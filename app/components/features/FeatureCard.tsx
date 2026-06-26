import { memo } from 'react';
import type { Feature } from '@/app/types';
import FeatureIcon from './FeatureIcon';
import FeatureContent from './FeatureContent';
import { ChevronRightIcon } from '@/app/components/icons';

interface FeatureCardProps {
  feature: Feature;
  index: number;
  isActive: boolean;
  onHover: (index: number) => void;
}

const FeatureCard = memo(function FeatureCard({
  feature,
  index,
  isActive,
  onHover,
}: FeatureCardProps) {
  return (
    <article
      onMouseEnter={() => onHover(index)}
      className={`
        relative p-8 rounded-2xl border transition-all duration-200 ease-out flex flex-col h-full
        ${isActive ? 'border-forsythia/30 shadow-lg shadow-expedition/[0.04] -translate-y-1' : 'border-expedition/[0.06] hover:border-forsythia/20'}
        ${index % 2 === 0 ? 'bg-white/50' : 'bg-mint/20'}
      `}
      aria-label={feature.title}
    >
      <div className="w-12 h-12 mb-6">
        <FeatureIcon iconName={feature.icon} isActive={isActive} />
      </div>

      <div className="flex-1">
        <FeatureContent title={feature.title} description={feature.description} />
      </div>

      <div
        className={`
          mt-6 flex items-center gap-1 font-body text-xs font-semibold uppercase tracking-widest text-forsythia
          transition-all duration-200 ease-out origin-left
          ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
        `}
        aria-hidden={!isActive}
      >
        Learn more <ChevronRightIcon size={14} />
      </div>

      {/* Subtle corner accent */}
      <div
        className={`
          absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl
          transition-opacity duration-200 ease-out
          ${isActive ? 'opacity-100' : 'opacity-0'}
        `}
        aria-hidden="true"
      >
        <div className="absolute top-0 right-0 w-8 h-8 bg-forsythia/10 rounded-bl-2xl" />
      </div>
    </article>
  );
});

export default FeatureCard;
