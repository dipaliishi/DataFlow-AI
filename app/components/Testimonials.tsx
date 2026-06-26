import { TESTIMONIALS } from '@/app/constants/data';
import TestimonialCard from '@/app/components/TestimonialCard';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 sm:py-32 bg-arctic"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-xs font-medium text-forsythia uppercase tracking-[0.2em] mb-4">
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-noir tracking-tight"
          >
            Trusted by{' '}
            <span className="text-expedition">industry leaders</span>
          </h2>
          <p className="mt-5 font-body text-base text-expedition/70 leading-relaxed">
            See what engineering and data teams have to say about DataFlow AI.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
