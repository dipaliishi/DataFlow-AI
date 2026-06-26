import { memo } from 'react';
import type { BillingCycle } from '@/app/types';

interface BillingToggleProps {
  cycle: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
}

const BillingToggle = memo(function BillingToggle({ cycle, onChange }: BillingToggleProps) {
  const isAnnual = cycle === 'annual';

  return (
    <div className="flex items-center gap-4">
      <span
        className={`font-body text-sm font-medium transition-colors duration-200 ${
          !isAnnual ? 'text-noir' : 'text-expedition/60'
        }`}
      >
        Monthly
      </span>
      
      <button
        type="button"
        role="switch"
        aria-checked={isAnnual}
        aria-label="Toggle annual billing"
        onClick={() => onChange(isAnnual ? 'monthly' : 'annual')}
        className={`
          relative inline-flex h-7 w-14 items-center rounded-full
          transition-colors duration-300 ease-in-out focus-visible:outline-2
          focus-visible:outline-offset-2 focus-visible:outline-forsythia
          ${isAnnual ? 'bg-noir' : 'bg-mint'}
        `}
      >
        <span
          className={`
            inline-block h-5 w-5 transform rounded-full bg-white shadow-sm
            transition-transform duration-300 ease-in-out
            ${isAnnual ? 'translate-x-8' : 'translate-x-1'}
          `}
          aria-hidden="true"
        />
      </button>

      <div className="flex items-center gap-2">
        <span
          className={`font-body text-sm font-medium transition-colors duration-200 ${
            isAnnual ? 'text-noir' : 'text-expedition/60'
          }`}
        >
          Annual
        </span>
        <span className="inline-flex items-center rounded-full bg-forsythia/20 px-2 py-0.5 font-body text-[10px] font-bold text-forsythia uppercase tracking-wider">
          Save 20%
        </span>
      </div>
    </div>
  );
});

export default BillingToggle;
