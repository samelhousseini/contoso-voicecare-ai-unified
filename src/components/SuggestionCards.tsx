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
    return IconComponent ? <IconComponent size={16} weight="regular" /> : null;
  };

  const renderCard = (card: SuggestionCard) => (
    <Card 
      key={card.id} 
      className={`cursor-pointer transition-all hover:shadow-sm border ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary/30 hover:bg-accent/5'
      }`}
      onClick={() => handleCardClick(card)}
    >
      <CardContent className="p-3">
        <div className="flex items-start gap-2">
          <div className="text-primary/80 mt-0.5 flex-shrink-0">
            {renderIcon(card.icon)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-xs mb-1 truncate leading-tight">{card.title}</h3>
            <p className="text-xs text-muted-foreground mb-2 line-clamp-2 leading-tight">{card.subtitle}</p>
            <Button 
              size="sm" 
              variant="secondary"
              className="w-full text-xs h-6 px-2"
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
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Quick Help</h2>
        <Dialog open={showAll} onOpenChange={setShowAll}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="text-xs">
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

      <div className="grid grid-cols-2 gap-2">
        {DEFAULT_SUGGESTION_CARDS.slice(0, 10).map(renderCard)}
      </div>
    </div>
  );
}