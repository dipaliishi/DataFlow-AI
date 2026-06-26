'use client';

import { useState, useCallback } from 'react';
import { FAQ_ITEMS } from '@/app/constants/data';
import FAQItem from '@/app/components/FAQItem';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = useCallback((index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 bg-mint/20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-xs font-medium text-forsythia uppercase tracking-[0.2em] mb-4">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-noir tracking-tight"
          >
            Frequently asked{' '}
            <span className="text-expedition">questions</span>
          </h2>
          <p className="mt-5 font-body text-base text-expedition/70 leading-relaxed">
            Everything you need to know about DataFlow AI.
          </p>
        </div>

        {/* FAQ List */}
        <div className="bg-white/50 rounded-2xl border border-expedition/[0.06] px-8">
          {FAQ_ITEMS.map((item, index) => (
            <FAQItem
              key={item.id}
              item={item}
              isOpen={activeIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
