import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SuggestionCard } from '@/lib/types';
import { DEFAULT_SUGGESTION_CARDS, ADDITIONAL_CARDS } from '@/lib/constants';
import * as PhosphorIcons from '@phosphor-icons/react';

interface SuggestionCardsProps {
  onSuggestionClick: (prompt: string) => void;
  disabled?: boolean;
}

export function SuggestionCards({ onSuggestionClick, disabled = false }: SuggestionCardsProps) {
  const allCards = [...DEFAULT_SUGGESTION_CARDS, ...ADDITIONAL_CARDS];

  const handleCardClick = (card: SuggestionCard) => {
    if (disabled) return;
    onSuggestionClick(card.prompt);
  };

  const renderIcon = (iconName: string) => {
    const IconComponent = (PhosphorIcons as any)[iconName];
    return IconComponent ? <IconComponent size={14} weight="regular" /> : null;
  };

  const renderCard = (card: SuggestionCard) => (
    <Card 
      key={card.id} 
      className={`cursor-pointer transition-all hover:shadow-sm border ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary/30 hover:bg-accent/5'
      }`}
      onClick={() => handleCardClick(card)}
    >
      <CardContent className="p-2.5">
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
              className="w-full text-xs h-5 px-2 py-0"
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
    <div className="space-y-3 h-full flex flex-col">
      <div className="flex items-center">
        <h2 className="text-base font-semibold">Quick Help</h2>
      </div>

      <div className="grid grid-cols-3 grid-rows-5 gap-2 flex-1">
        {allCards.map(renderCard)}
      </div>
    </div>
  );
}