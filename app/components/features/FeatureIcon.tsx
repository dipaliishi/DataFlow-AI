import { memo } from 'react';
import { ICON_MAP } from '@/app/components/icons';

interface FeatureIconProps {
  iconName: string;
  isActive?: boolean;
}

const FeatureIcon = memo(function FeatureIcon({ iconName, isActive = false }: FeatureIconProps) {
  const IconComponent = ICON_MAP[iconName];

  if (!IconComponent) return null;

  return (
    <div
      className={`
        flex items-center justify-center rounded-xl bg-arctic border
        transition-colors duration-150 ease-out
        ${isActive ? 'border-forsythia/30' : 'border-expedition/[0.06]'}
      `}
      aria-hidden="true"
    >
      <IconComponent
        size={22}
        className={`
          transition-colors duration-150 ease-out
          ${isActive ? 'text-noir' : 'text-expedition'}
        `}
      />
    </div>
  );
});

export default FeatureIcon;
