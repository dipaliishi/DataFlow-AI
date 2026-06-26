import { memo } from 'react';
import type { PricingTier } from '@/app/types';
import PriceDisplay from '@/app/components/PriceDisplay';
import FeatureList from '@/app/components/FeatureList';
import CTAButton from '@/app/components/CTAButton';

interface PricingCardProps {
  tier: PricingTier;
}

const PricingCard = memo(function PricingCard({ tier }: PricingCardProps) {
  return (
    <article
      className={`
        relative flex flex-col rounded-2xl border p-8 lg:p-10
        transition-all duration-150 ease-out
        ${
          tier.highlighted
            ? 'bg-noir text-white border-noir shadow-xl shadow-noir/10 scale-[1.02] lg:scale-105'
            : 'bg-white/50 border-expedition/[0.06] hover:-translate-y-1 hover:shadow-lg hover:shadow-expedition/[0.04]'
        }
      `}
      aria-label={`${tier.name} pricing plan`}
    >
      {/* Popular badge */}
      {tier.highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-block rounded-full bg-forsythia px-4 py-1 font-body text-xs font-semibold text-noir">
            Most Popular
          </span>
        </div>
      )}

      {/* Tier name */}
      <h3
        className={`font-heading text-lg font-bold tracking-tight ${
          tier.highlighted ? 'text-white' : 'text-noir'
        }`}
      >
        {tier.name}
      </h3>

      <PriceDisplay 
        price={tier.price} 
        period={tier.period} 
        highlighted={tier.highlighted} 
      />

      {/* Description */}
      <p
        className={`mt-4 font-body text-sm leading-relaxed ${
          tier.highlighted ? 'text-white/70' : 'text-expedition/70'
        }`}
      >
        {tier.description}
      </p>

      {/* Divider */}
      <div
        className={`my-8 h-px ${
          tier.highlighted ? 'bg-white/10' : 'bg-expedition/[0.06]'
        }`}
      />

      <FeatureList 
        features={tier.features} 
        highlighted={tier.highlighted} 
      />

      <CTAButton 
        cta={tier.cta} 
        highlighted={tier.highlighted} 
      />
    </article>
  );
});

export default PricingCard;
