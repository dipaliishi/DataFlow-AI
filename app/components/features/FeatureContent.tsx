import { memo } from 'react';

interface FeatureContentProps {
  title: string;
  description: string;
}

const FeatureContent = memo(function FeatureContent({ title, description }: FeatureContentProps) {
  return (
    <div>
      <h3 className="font-heading text-lg font-bold text-noir tracking-tight mb-2">
        {title}
      </h3>
      <p className="font-body text-sm text-expedition/70 leading-relaxed">
        {description}
      </p>
    </div>
  );
});

export default FeatureContent;
