'use client';

import PricingCard from '@/app/components/PricingCard';
import CurrencySelector from '@/app/components/CurrencySelector';
import BillingToggle from '@/app/components/BillingToggle';
import { usePricing } from '@/app/hooks/usePricing';

export default function Pricing() {
  const {
    currency,
    billingCycle,
    handleCurrencyChange,
    handleBillingChange,
    computedTiers,
  } = usePricing();

  return (
    <section
      id="pricing"
      className="py-24 sm:py-32 bg-arctic"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-xs font-medium text-forsythia uppercase tracking-[0.2em] mb-4">
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-noir tracking-tight"
          >
            Simple, transparent{' '}
            <span className="text-expedition">pricing</span>
          </h2>
          <p className="mt-5 font-body text-base text-expedition/70 leading-relaxed">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mb-10">
          <CurrencySelector currency={currency} onChange={handleCurrencyChange} />
          <BillingToggle cycle={billingCycle} onChange={handleBillingChange} />
        </div>

        {/* Smart Actions */}
        <div className="flex justify-center mb-16">
          <button 
            onClick={() => {
              const el = document.getElementById('pricing-tier-professional');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('ring-4', 'ring-forsythia', 'ring-offset-4', 'transition-all', 'duration-500');
                setTimeout(() => el.classList.remove('ring-4', 'ring-forsythia', 'ring-offset-4'), 2000);
              }
            }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-mint/20 border border-mint text-expedition font-body text-xs font-bold hover:bg-mint/40 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-forsythia animate-pulse" />
            AI: Recommend Best Plan
          </button>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-start max-w-5xl mx-auto">
          {computedTiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>
      </div>
    </section>
  );
}
