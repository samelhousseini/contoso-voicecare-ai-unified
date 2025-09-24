import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { EscalationState } from '@/lib/types';
import { Microphone, PaperPlaneTilt, User, Clock } from '@phosphor-icons/react';

interface ChatComposerProps {
  onSendMessage: (message: string) => void;
  onEscalate: () => void;
  escalationState: EscalationState;
  disabled?: boolean;
}

export function ChatComposer({ onSendMessage, onEscalate, escalationState, disabled = false }: ChatComposerProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const getEscalationButton = () => {
    switch (escalationState.status) {
      case 'available':
        return (
          <Button
            variant="outline"
            size="sm"
            onClick={onEscalate}
            disabled={disabled}
            className="gap-2"
          >
            <User size={16} />
            Request Human
          </Button>
        );
      case 'queued':
        return (
          <Badge variant="secondary" className="gap-2 py-2 px-3">
            <Clock size={16} />
            Queued
            {escalationState.queuePosition && ` (#${escalationState.queuePosition})`}
          </Badge>
        );
      case 'connected':
        return (
          <Badge variant="default" className="gap-2 py-2 px-3">
            <User size={16} />
            Connected to Human
          </Badge>
        );
    }
  };

  return (
    <div className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="p-4 space-y-3">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="flex-1 relative">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Speak or type your question..."
              disabled={disabled}
              className="pr-12"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
              disabled={disabled}
            >
              <Microphone size={16} />
            </Button>
          </div>
          
          <Button 
            type="submit" 
            disabled={disabled || !message.trim()}
            className="gap-2"
          >
            <PaperPlaneTilt size={16} />
            Send
          </Button>
        </form>

        <div className="flex justify-between items-center">
          <div className="text-xs text-muted-foreground">
            Press Enter to send • Click mic for voice input
          </div>
          
          {getEscalationButton()}
        </div>
      </div>
    </div>
  );
}