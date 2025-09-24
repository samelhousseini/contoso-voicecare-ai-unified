import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SessionState } from '@/lib/types';
import { Phone, PhoneX, Microphone, MicrophoneSlash } from '@phosphor-icons/react';

interface CallControlsProps {
  sessionState: SessionState;
  onStartCall: () => void;
  onEndCall: () => void;
  onToggleMute: () => void;
}

export function CallControls({ sessionState, onStartCall, onEndCall, onToggleMute }: CallControlsProps) {
  const getStatusText = () => {
    switch (sessionState.status) {
      case 'idle': return 'Idle';
      case 'connecting': return 'Connecting';
      case 'connected': return 'Live';
      case 'ended': return 'Ended';
      default: return 'Unknown';
    }
  };

  const getStatusVariant = () => {
    switch (sessionState.status) {
      case 'idle': return 'secondary' as const;
      case 'connecting': return 'default' as const;
      case 'connected': return 'default' as const;
      case 'ended': return 'destructive' as const;
      default: return 'secondary' as const;
    }
  };

  const isConnected = sessionState.status === 'connected';
  const isConnecting = sessionState.status === 'connecting';
  
  return (
    <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <Button
            onClick={isConnected ? onEndCall : onStartCall}
            disabled={isConnecting}
            variant={isConnected ? "destructive" : "default"}
            size="lg"
            className="gap-2"
          >
            {isConnected ? (
              <>
                <PhoneX size={20} />
                End Call
              </>
            ) : (
              <>
                <Phone size={20} />
                {isConnecting ? 'Connecting...' : 'Start Call'}
              </>
            )}
          </Button>
          
          {isConnected && (
            <Button
              onClick={onToggleMute}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              {sessionState.isMuted ? (
                <MicrophoneSlash size={20} />
              ) : (
                <Microphone size={20} />
              )}
            </Button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Badge variant={getStatusVariant()}>
            {getStatusText()}
            {sessionState.isMuted && ' (Muted)'}
          </Badge>
        </div>
      </div>
    </div>
  );
}