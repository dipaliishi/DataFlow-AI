import { memo } from 'react';
import Link from 'next/link';
import type { Feature } from '@/app/types';
import FeatureIcon from './FeatureIcon';
import FeatureContent from './FeatureContent';
import { ChevronDownIcon, ChevronRightIcon } from '@/app/components/icons';

interface AccordionItemProps {
  feature: Feature;
  index: number;
  isOpen: boolean;
  onToggle: (index: number) => void;
}

const AccordionItem = memo(function AccordionItem({
  feature,
  index,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <div
      className={`
        border-b border-expedition/[0.06] last:border-b-0
        transition-colors duration-200
        ${isOpen ? 'bg-white/50' : 'bg-transparent hover:bg-mint/10'}
      `}
    >
      <button
        type="button"
        className="w-full flex items-center justify-between p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forsythia focus-visible:ring-inset"
        onClick={() => onToggle(index)}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${feature.id}`}
        id={`accordion-header-${feature.id}`}
      >
        <div className="flex items-center gap-4 text-left">
          <div className="w-10 h-10 shrink-0">
            <FeatureIcon iconName={feature.icon} isActive={isOpen} />
          </div>
          <span className={`font-heading text-base font-bold tracking-tight transition-colors duration-200 ${isOpen ? 'text-noir' : 'text-expedition'}`}>
            {feature.title}
          </span>
        </div>
        <ChevronDownIcon
          size={16}
          className={`shrink-0 text-expedition transition-transform duration-300 ease-in-out ${
            isOpen ? '-rotate-180 text-noir' : ''
          }`}
        />
      </button>

      <div
        id={`accordion-content-${feature.id}`}
        role="region"
        aria-labelledby={`accordion-header-${feature.id}`}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 pt-0 ml-14">
            <FeatureContent title="" description={feature.description} />
            <Link
              href="#"
              className={`
                mt-4 inline-flex items-center gap-1 font-body text-xs font-semibold uppercase tracking-widest text-forsythia
                transition-opacity duration-300 ease-out delay-100
                ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
              `}
              tabIndex={isOpen ? 0 : -1}
            >
              Learn more <ChevronRightIcon size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
});

export default AccordionItem;
