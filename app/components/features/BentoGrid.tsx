import { memo } from 'react';
import type { Feature } from '@/app/types';
import FeatureCard from './FeatureCard';

interface BentoGridProps {
  features: Feature[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

const BentoGrid = memo(function BentoGrid({
  features,
  activeIndex,
  setActiveIndex,
}: BentoGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <FeatureCard
          key={feature.id}
          feature={feature}
          index={index}
          isActive={activeIndex === index}
          onHover={setActiveIndex}
        />
      ))}
    </div>
  );
});

export default BentoGrid;
