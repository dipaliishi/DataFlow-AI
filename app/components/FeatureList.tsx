import { memo } from 'react';
import { CheckIcon } from '@/app/components/icons';

interface FeatureListProps {
  features: string[];
  highlighted: boolean;
}

const FeatureList = memo(function FeatureList({ features, highlighted }: FeatureListProps) {
  return (
    <ul className="flex-1 space-y-3.5" role="list">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3">
          <CheckIcon
            size={16}
            className={`flex-shrink-0 mt-0.5 ${
              highlighted ? 'text-forsythia' : 'text-expedition'
            }`}
          />
          <span
            className={`font-body text-sm ${
              highlighted ? 'text-white/80' : 'text-expedition/70'
            }`}
          >
            {feature}
          </span>
        </li>
      ))}
    </ul>
  );
});

export default FeatureList;
