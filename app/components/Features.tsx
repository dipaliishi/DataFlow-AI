'use client';

import { FEATURES } from '@/app/constants/data';
import BentoGrid from '@/app/components/features/BentoGrid';
import Accordion from '@/app/components/features/Accordion';
import { useResponsiveFeatureState } from '@/app/hooks/useResponsiveFeatureState';

export default function Features() {
  const { activeIndex, setFeatureActive } = useResponsiveFeatureState(0);

  return (
    <section
      id="features"
      className="py-24 sm:py-32 bg-arctic"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <p className="font-body text-xs font-medium text-forsythia uppercase tracking-[0.2em] mb-4">
            Features
          </p>
          <h2
            id="features-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-noir tracking-tight"
          >
            Everything you need to{' '}
            <span className="text-expedition">automate data</span>
          </h2>
          <p className="mt-5 font-body text-base text-expedition/70 leading-relaxed max-w-lg">
            A comprehensive platform that brings together automation, analytics, and
            AI — so your team can focus on what matters most.
          </p>
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden md:block">
          <BentoGrid
            features={FEATURES}
            activeIndex={activeIndex}
            setActiveIndex={setFeatureActive}
          />
        </div>

        {/* Mobile Accordion */}
        <div className="block md:hidden">
          <Accordion
            features={FEATURES}
            activeIndex={activeIndex}
            setActiveIndex={setFeatureActive}
          />
        </div>
      </div>
    </section>
  );
}
