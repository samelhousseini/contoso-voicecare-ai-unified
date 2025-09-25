import { useState, useCallback, useRef } from 'react';
import { ChatMessage, SessionState } from '@/lib/types';
import { CLIENT_CONFIG, SYSTEM_PROMPT } from '@/lib/constants';

interface UseRealtimeSessionOptions {
  onMessage?: (message: ChatMessage) => void;
  onStateChange?: (state: SessionState) => void;
}

export function useRealtimeSession(options: UseRealtimeSessionOptions = {}) {
  const [sessionState, setSessionState] = useState<SessionState>({
    status: 'idle',
    dataChannel: null,
    peerConnection: null,
    clientMedia: null,
    isMuted: false
  });

  const [cachedTools, setCachedTools] = useState<any[] | null>(null);
  const [toolChoice, setToolChoice] = useState('auto');
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  const ensureToolsLoaded = useCallback(async () => {
    if (cachedTools !== null) return;

    const response = await fetch(`${CLIENT_CONFIG.backendBaseUrl}/tools`);
    if (!response.ok) {
      throw new Error(`Unable to retrieve tool definitions (${response.status})`);
    }

    const data = await response.json();
    setCachedTools(data.tools ?? []);
    setToolChoice(data.tool_choice ?? 'auto');
    
    console.log(`Loaded ${(data.tools ?? []).length} tool definition(s)`);
  }, [cachedTools]);

  const requestSession = useCallback(async () => {
    const response = await fetch(`${CLIENT_CONFIG.backendBaseUrl}/session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        deployment: CLIENT_CONFIG.deployment,
        voice: CLIENT_CONFIG.voice,
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      throw new Error(`Session request failed: ${details}`);
    }

    const payload = await response.json();
    return {
      sessionId: payload.session_id,
      ephemeralKey: payload.ephemeral_key,
      webrtcUrl: payload.webrtc_url,
    };
  }, []);

  const startSession = useCallback(async () => {
    setSessionState(prev => ({ ...prev, status: 'connecting' }));
    
    try {
      await ensureToolsLoaded();
      const session = await requestSession();

      console.log("Ephemeral Key Received: ***");
      console.log(`WebRTC Session Id = ${session.sessionId}`);

      const peerConnection = new RTCPeerConnection();
      
      // Create audio element for playback
      if (!audioElementRef.current) {
        audioElementRef.current = document.createElement('audio');
        audioElementRef.current.autoplay = true;
        document.body.appendChild(audioElementRef.current);
      }

      peerConnection.ontrack = (event) => {
        if (audioElementRef.current) {
          audioElementRef.current.srcObject = event.streams[0];
        }
      };

      const clientMedia = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioTrack = clientMedia.getAudioTracks()[0];
      peerConnection.addTrack(audioTrack);

      const dataChannel = peerConnection.createDataChannel('realtime-channel');

      const newState: SessionState = {
        status: 'connecting',
        dataChannel,
        peerConnection,
        clientMedia,
        isMuted: false
      };

      dataChannel.addEventListener('open', () => {
        console.log('Data channel is open');
        const connectedState = { ...newState, status: 'connected' as const };
        setSessionState(connectedState);
        options.onStateChange?.(connectedState);
        
        // Send session update
        sendSessionUpdate(dataChannel, cachedTools!, toolChoice);
      });

      dataChannel.addEventListener('message', async (event) => {
        const realtimeEvent = JSON.parse(event.data);
        await handleRealtimeEvent(realtimeEvent, dataChannel);
      });

      dataChannel.addEventListener('close', () => {
        console.log('Data channel is closed');
        const endedState = { ...newState, status: 'ended' as const };
        setSessionState(endedState);
        options.onStateChange?.(endedState);
      });

      // WebRTC negotiation
      console.log(`Negotiating WebRTC connection for session ${session.sessionId}`);
      const offer = await peerConnection.createOffer();
      await peerConnection.setLocalDescription(offer);

      const sdpResponse = await fetch(`${session.webrtcUrl}?model=${encodeURIComponent(CLIENT_CONFIG.deployment)}`, {
        method: 'POST',
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${session.ephemeralKey}`,
          'Content-Type': 'application/sdp',
        },
      });

      if (!sdpResponse.ok) {
        throw new Error(`WebRTC negotiation failed (${sdpResponse.status})`);
      }

      const answer = { type: 'answer' as RTCSdpType, sdp: await sdpResponse.text() };
      await peerConnection.setRemoteDescription(answer);

      setSessionState(newState);
      options.onStateChange?.(newState);

    } catch (error) {
      console.error('Failed to start session', error);
      setSessionState(prev => ({ ...prev, status: 'idle' }));
      throw error;
    }
  }, [ensureToolsLoaded, requestSession, cachedTools, toolChoice, options]);

  const endSession = useCallback(() => {
    const { dataChannel, peerConnection, clientMedia } = sessionState;
    
    if (dataChannel?.readyState === 'open') {
      dataChannel.close();
    }
    
    if (peerConnection) {
      peerConnection.getSenders().forEach(sender => sender.track?.stop());
      peerConnection.close();
    }
    
    if (clientMedia) {
      clientMedia.getTracks().forEach(track => track.stop());
    }
    
    if (audioElementRef.current) {
      audioElementRef.current.srcObject = null;
    }

    const endedState: SessionState = {
      status: 'ended',
      dataChannel: null,
      peerConnection: null,
      clientMedia: null,
      isMuted: false
    };
    
    setSessionState(endedState);
    options.onStateChange?.(endedState);
    console.log("Session closed.");
  }, [sessionState, options]);

  const toggleMute = useCallback(() => {
    if (sessionState.clientMedia) {
      const audioTrack = sessionState.clientMedia.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setSessionState(prev => ({ ...prev, isMuted: !audioTrack.enabled }));
      }
    }
  }, [sessionState.clientMedia]);

  const sendTextMessage = useCallback((text: string) => {
    const { dataChannel } = sessionState;
    if (!dataChannel || dataChannel.readyState !== 'open') {
      throw new Error('Data channel is not ready. Start the session first.');
    }

    if (!text.trim()) {
      throw new Error('Please enter a message before sending.');
    }

    const conversationEvent = {
      type: 'conversation.item.create',
      item: {
        type: 'message',
        role: 'user',
        content: [
          {
            type: 'input_text',
            text,
          },
        ],
      },
    };

    dataChannel.send(JSON.stringify(conversationEvent));
    dataChannel.send(
      JSON.stringify({
        type: 'response.create',
        // response: {
        //     output_modalities: ["audio"], //["text", "audio"],
        // },
      })
    );

    // Create user message
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      timestamp: Date.now()
    };
    
    options.onMessage?.(userMessage);
    console.log(`Sent user text: ${text}`);
  }, [sessionState, options]);

  const handleRealtimeEvent = useCallback(async (event: any, dataChannel: RTCDataChannel) => {
    console.log(event); // Add logging like in working version

    if (event.type === "session.error") {
      console.log(`Error: ${event.error.message}`);
    } else if (event.type === "session.end") {
      console.log("Session ended.");
    } else if (event.type === "response.output_text.delta") {
      console.log(`Text delta: ${event.delta}`);
    } else if (event.type === "response.output_text.done") {
      console.log("Text response complete.");
    } else if (event.type === "response.output_audio_transcript.delta") {
      console.log(`Transcript delta: ${event.delta}`);
    } else if (event.type === "response.done") {
      await handleResponseDone(event, dataChannel);
    } else {
      console.log(`Received server event: ${JSON.stringify(event)}`);
    }
  }, [options]);

  const handleResponseDone = useCallback(async (event: any, dataChannel: RTCDataChannel) => {
    const response = event.response;
    if (!response || !Array.isArray(response.output)) {
      return;
    }

    for (const item of response.output) {
      if (item.type === 'function_call') {
        await fulfillFunctionCall(item, dataChannel);
      } else if (item.type === 'message') {
        // Handle assistant message
        const assistantMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: item.content?.[0]?.text || '',
          timestamp: Date.now()
        };
        options.onMessage?.(assistantMessage);
      }
    }
  }, [options]);

  const fulfillFunctionCall = useCallback(async (functionCallItem: any, dataChannel: RTCDataChannel) => {
    const callId = functionCallItem.call_id;
    const functionName = functionCallItem.name;
    const argumentsPayload = functionCallItem.arguments ?? {};

    console.log(`Model requested function: ${functionName}`);

    // Create tool call message
    const toolCallMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'tool_call',
      content: `Calling ${functionName}`,
      timestamp: Date.now(),
      toolName: functionName,
      toolArgs: argumentsPayload
    };
    options.onMessage?.(toolCallMessage);

    try {
      const response = await fetch(`${CLIENT_CONFIG.backendBaseUrl}/function-call`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: functionName,
          call_id: callId,
          arguments: argumentsPayload,
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`Backend error (${response.status}): ${detail}`);
      }

      const result = await response.json();
      
      // Create tool result message
      const toolResultMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'tool_result',
        content: `Result: ${JSON.stringify(result.output)}`,
        timestamp: Date.now(),
        toolName: functionName,
        toolResult: result.output
      };
      options.onMessage?.(toolResultMessage);

      sendFunctionCallOutput(dataChannel, callId, result.output);
      console.log(`Provided output for ${functionName}`);
    } catch (error: any) {
      console.error(`Function ${functionName} failed`, error);
      const errorPayload = { error: error.message };
      
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'tool_result',
        content: `Error: ${error.message}`,
        timestamp: Date.now(),
        toolName: functionName,
        toolResult: errorPayload
      };
      options.onMessage?.(errorMessage);

      sendFunctionCallOutput(dataChannel, callId, errorPayload);
      console.log(`Function ${functionName} failed: ${error.message}`);
    }
  }, [options]);

  const sendFunctionCallOutput = useCallback((dataChannel: RTCDataChannel, callId: string, output: any) => {
    const conversationEvent = {
      type: 'conversation.item.create',
      item: {
        type: 'function_call_output',
        call_id: callId,
        output: JSON.stringify(output),
      },
    };

    dataChannel.send(JSON.stringify(conversationEvent));
    dataChannel.send(JSON.stringify({ type: 'response.create' }));
    console.log(`Sent function_call_output for call ${callId}`);
  }, []);

  const sendSessionUpdate = useCallback((dataChannel: RTCDataChannel, tools: any[], toolChoiceValue: string) => {
    const sessionPayload: any = {
      type: 'session.update',
      session: {
        instructions: SYSTEM_PROMPT,
        // output_modalities: ['text', 'audio'], // Comment out to match working version
      },
    };

    if (Array.isArray(tools) && tools.length > 0) {
      sessionPayload.session.tools = tools;
      sessionPayload.session.tool_choice = toolChoiceValue ?? 'auto';
    }

    dataChannel.send(JSON.stringify(sessionPayload));
    console.log(`Sent session.update: ${JSON.stringify(sessionPayload)}`);
  }, []);

  return {
    sessionState,
    startSession,
    endSession,
    toggleMute,
    sendTextMessage,
    isConnected: sessionState.status === 'connected'
  };
}