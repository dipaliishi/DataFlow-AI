import { memo } from 'react';
import type { FAQItem as FAQItemType } from '@/app/types';
import { ChevronDownIcon } from '@/app/components/icons';

interface FAQItemProps {
  item: FAQItemType;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem = memo(function FAQItem({ item, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-expedition/[0.06] last:border-b-0">
      <div className="py-6">
        <button
          type="button"
          className="flex items-center justify-between w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forsythia focus-visible:ring-offset-4 focus-visible:ring-offset-white rounded-lg"
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${item.id}`}
          onClick={onToggle}
        >
          <h3 className={`font-heading text-base font-semibold pr-4 tracking-tight transition-colors duration-200 ${isOpen ? 'text-noir' : 'text-expedition group-hover:text-noir'}`}>
            {item.question}
          </h3>
          <ChevronDownIcon
            size={18}
            className={`flex-shrink-0 transition-transform duration-300 ease-in-out ${
              isOpen ? '-rotate-180 text-noir' : 'text-expedition/40 group-hover:text-expedition/70'
            }`}
          />
        </button>

        <div
          id={`faq-answer-${item.id}`}
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
            isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
          role="region"
          aria-labelledby={`faq-question-${item.id}`}
        >
          <div className="overflow-hidden">
            <p className="font-body text-sm text-expedition/70 leading-relaxed max-w-2xl pt-4">
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default FAQItem;
