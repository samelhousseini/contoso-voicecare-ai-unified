import { useState, useCallback } from 'react';
import { useKV } from '@github/spark/hooks';
import { toast, Toaster } from 'sonner';
import { CallControls } from '@/components/CallControls';
import { SuggestionCards } from '@/components/SuggestionCards';
import { MessageBubble } from '@/components/MessageBubble';
import { ChatComposer } from '@/components/ChatComposer';
import { ContextPanel } from '@/components/ContextPanel';
import { useRealtimeSession } from '@/hooks/use-realtime-session';
import { ChatMessage, EscalationState, CustomerProfile, RecentAction } from '@/lib/types';

function App() {
  const [messages, setMessages] = useKV<ChatMessage[]>('chat-messages', []);
  const [escalationState, setEscalationState] = useState<EscalationState>({ status: 'available' });
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile | undefined>();
  const [recentActions, setRecentActions] = useKV<RecentAction[]>('recent-actions', []);
  const [caseNotes, setCaseNotes] = useKV<string[]>('case-notes', []);

  const handleMessage = useCallback((message: ChatMessage) => {
    setMessages(prev => [...(prev || []), message]);
    
    // Auto-generate case notes for tool calls
    if (message.role === 'tool_call') {
      const note = `Called ${message.toolName} at ${new Date(message.timestamp).toLocaleTimeString()}`;
      setCaseNotes(prev => [...(prev || []), note]);
    }
  }, [setMessages, setCaseNotes]);

  const handleStateChange = useCallback((state: any) => {
    if (state.status === 'connected') {
      toast.success('Call connected successfully');
    } else if (state.status === 'ended') {
      toast.info('Call ended');
    }
  }, []);

  const { sessionState, startSession, endSession, toggleMute, sendTextMessage, isConnected } = useRealtimeSession({
    onMessage: handleMessage,
    onStateChange: handleStateChange
  });

  const handleStartCall = async () => {
    try {
      await startSession();
    } catch (error: any) {
      toast.error(`Failed to start call: ${error.message}`);
    }
  };

  const handleSendMessage = (text: string) => {
    try {
      sendTextMessage(text);
    } catch (error: any) {
      toast.error(`Failed to send message: ${error.message}`);
    }
  };

  const handleSuggestionClick = (prompt: string) => {
    if (isConnected) {
      handleSendMessage(prompt);
    } else {
      toast.info('Please start a call first');
    }
  };

  const handleEscalate = () => {
    setEscalationState({ status: 'queued', queuePosition: 1 });
    toast.info('Connecting you to a human agent...');
    
    // Simulate queue processing
    setTimeout(() => {
      setEscalationState({ status: 'connected' });
      toast.success('Connected to human agent');
      
      // Add human agent message
      const humanMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'human_agent',
        content: 'Hi! I\'m a human agent taking over this conversation. I can see your chat history. How can I help you further?',
        timestamp: Date.now()
      };
      setMessages(prev => [...(prev || []), humanMessage]);
    }, 3000);
  };

  const handleCopyNotes = () => {
    const notesText = (caseNotes || []).join('\n');
    navigator.clipboard.writeText(notesText).then(() => {
      toast.success('Case notes copied to clipboard');
    });
  };

  const handleUndoAction = (actionId: string) => {
    setRecentActions(prev => (prev || []).filter(action => action.id !== actionId));
    toast.success('Action undone');
  };

  return (
    <div className="min-h-screen bg-background">
      <CallControls
        sessionState={sessionState}
        onStartCall={handleStartCall}
        onEndCall={endSession}
        onToggleMute={toggleMute}
      />

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[calc(100vh-200px)]">
          {/* Left Panel - Suggestions */}
          <div className="lg:col-span-1">
            <SuggestionCards
              onSuggestionClick={handleSuggestionClick}
              disabled={!isConnected}
            />
          </div>

          {/* Main Content - Chat */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="flex-1 bg-card rounded-lg border overflow-hidden">
              <div className="flex flex-col h-full">
                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {(messages || []).length === 0 ? (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold mb-2">Welcome to Contoso VoiceCare</h3>
                        <p className="text-sm">Start a call or click a suggestion to begin</p>
                      </div>
                    </div>
                  ) : (
                    (messages || []).map((message) => (
                      <MessageBubble key={message.id} message={message} />
                    ))
                  )}
                </div>

                {/* Chat Composer */}
                <ChatComposer
                  onSendMessage={handleSendMessage}
                  onEscalate={handleEscalate}
                  escalationState={escalationState}
                  disabled={!isConnected}
                />
              </div>
            </div>
          </div>

          {/* Right Panel - Context */}
          <div className="lg:col-span-1">
            <ContextPanel
              customerProfile={customerProfile}
              recentActions={recentActions || []}
              caseNotes={caseNotes || []}
              onCopyNotes={handleCopyNotes}
              onUndoAction={handleUndoAction}
            />
          </div>
        </div>
      </div>

      <Toaster position="top-right" />
    </div>
  );
}

export default App;