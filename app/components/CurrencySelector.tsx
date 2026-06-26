import { memo } from 'react';
import type { CurrencyCode } from '@/app/types';
import { PRICING_CONFIG } from '@/app/constants/data';

interface CurrencySelectorProps {
  currency: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
}

const currencies = Object.keys(PRICING_CONFIG.currencies) as CurrencyCode[];

const CurrencySelector = memo(function CurrencySelector({ currency, onChange }: CurrencySelectorProps) {
  return (
    <div
      className="inline-flex items-center rounded-lg bg-mint/40 p-1"
      role="group"
      aria-label="Currency selection"
    >
      {currencies.map((code) => {
        const isSelected = currency === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={isSelected}
            className={`
              relative px-4 py-1.5 font-body text-xs font-semibold rounded-md
              transition-all duration-200 ease-out
              ${isSelected ? 'text-noir shadow-sm bg-white' : 'text-expedition/70 hover:text-noir hover:bg-white/50'}
            `}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
});

export default CurrencySelector;
