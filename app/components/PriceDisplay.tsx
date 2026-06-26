import { memo, useEffect, useState } from 'react';

interface PriceDisplayProps {
  price: string;
  period: string;
  highlighted: boolean;
}

const PriceDisplay = memo(function PriceDisplay({ price, period, highlighted }: PriceDisplayProps) {
  const [displayedPrice, setDisplayedPrice] = useState(price);
  const [displayedPeriod, setDisplayedPeriod] = useState(period);
  const [isAnimating, setIsAnimating] = useState(false);

  // CSS transition for price change
  useEffect(() => {
    if (price !== displayedPrice || period !== displayedPeriod) {
      setIsAnimating(true);
      
      const timer = setTimeout(() => {
        setDisplayedPrice(price);
        setDisplayedPeriod(period);
        setIsAnimating(false);
      }, 150); // Matches the 150ms transition duration
      
      return () => clearTimeout(timer);
    }
  }, [price, period, displayedPrice, displayedPeriod]);

  return (
    <div className="mt-4 flex items-baseline gap-1 h-[48px]">
      <span
        className={`font-heading text-4xl font-bold tracking-tight transition-opacity duration-150 ease-out ${
          isAnimating ? 'opacity-0' : 'opacity-100'
        } ${highlighted ? 'text-white' : 'text-noir'}`}
      >
        {displayedPrice}
      </span>
      {displayedPeriod && (
        <span
          className={`font-body text-sm transition-opacity duration-150 ease-out ${
            isAnimating ? 'opacity-0' : 'opacity-100'
          } ${highlighted ? 'text-white/60' : 'text-expedition/50'}`}
        >
          {displayedPeriod}
        </span>
      )}
    </div>
  );
});

export default PriceDisplay;
