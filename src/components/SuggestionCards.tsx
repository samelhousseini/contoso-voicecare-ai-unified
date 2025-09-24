import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { SuggestionCard } from '@/lib/types';
import { DEFAULT_SUGGESTION_CARDS, ADDITIONAL_CARDS } from '@/lib/constants';
import { useState } from 'react';
import * as PhosphorIcons from '@phosphor-icons/react';

interface SuggestionCardsProps {
  onSuggestionClick: (prompt: string) => void;
  disabled?: boolean;
}

export function SuggestionCards({ onSuggestionClick, disabled = false }: SuggestionCardsProps) {
  const [showAll, setShowAll] = useState(false);

  const handleCardClick = (card: SuggestionCard) => {
    if (disabled) return;
    onSuggestionClick(card.prompt);
  };

  const renderIcon = (iconName: string) => {
    const IconComponent = (PhosphorIcons as any)[iconName];
    return IconComponent ? <IconComponent size={24} /> : null;
  };

  const renderCard = (card: SuggestionCard) => (
    <Card 
      key={card.id} 
      className={`cursor-pointer transition-all hover:shadow-md border-2 ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary/20'
      }`}
      onClick={() => handleCardClick(card)}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="text-primary mt-1">
            {renderIcon(card.icon)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm mb-1 truncate">{card.title}</h3>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{card.subtitle}</p>
            <Button 
              size="sm" 
              variant="secondary"
              className="w-full text-xs"
              disabled={disabled}
            >
              Try it
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Quick Help</h2>
        <Dialog open={showAll} onOpenChange={setShowAll}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              More Options
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>All Support Options</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {[...DEFAULT_SUGGESTION_CARDS, ...ADDITIONAL_CARDS].map(renderCard)}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {DEFAULT_SUGGESTION_CARDS.slice(0, 8).map(renderCard)}
      </div>
    </div>
  );
}