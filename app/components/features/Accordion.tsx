import { memo, useCallback } from 'react';
import type { Feature } from '@/app/types';
import AccordionItem from './AccordionItem';

interface AccordionProps {
  features: Feature[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

const Accordion = memo(function Accordion({
  features,
  activeIndex,
  setActiveIndex,
}: AccordionProps) {
  
  // Allow toggling closing the currently open item by clicking it again
  const handleToggle = useCallback((index: number) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  }, [activeIndex, setActiveIndex]);

  return (
    <div className="rounded-2xl border border-expedition/[0.06] overflow-hidden bg-mint/5">
      {features.map((feature, index) => (
        <AccordionItem
          key={feature.id}
          feature={feature}
          index={index}
          isOpen={activeIndex === index}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
});

export default Accordion;
