import type { Testimonial } from '@/app/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export default function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <article
      className={`
        relative p-8 rounded-2xl border border-expedition/[0.06]
        transition-all duration-150 ease-out
        hover:-translate-y-1 hover:shadow-lg hover:shadow-expedition/[0.04]
        ${index % 2 === 0 ? 'bg-white/50' : 'bg-mint/20'}
      `}
      aria-label={`Testimonial from ${testimonial.name}`}
    >
      {/* Quote mark */}
      <div className="mb-6" aria-hidden="true">
        <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
          <path
            d="M0 24V14.4C0 11.7333 0.533333 9.33333 1.6 7.2C2.66667 5.06667 4.13333 3.26667 6 1.8L9.6 4.8C8.26667 5.86667 7.2 7.06667 6.4 8.4C5.6 9.73333 5.2 11.2 5.2 12.8H10V24H0ZM18 24V14.4C18 11.7333 18.5333 9.33333 19.6 7.2C20.6667 5.06667 22.1333 3.26667 24 1.8L27.6 4.8C26.2667 5.86667 25.2 7.06667 24.4 8.4C23.6 9.73333 23.2 11.2 23.2 12.8H28V24H18Z"
            fill="#FFC801"
            opacity="0.3"
          />
        </svg>
      </div>

      {/* Quote */}
      <blockquote className="font-body text-base text-expedition leading-relaxed mb-8">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-4">
        {/* Avatar placeholder */}
        <div className="w-10 h-10 rounded-full bg-mint flex items-center justify-center flex-shrink-0">
          <span className="font-heading text-sm font-bold text-expedition">
            {testimonial.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-heading text-sm font-bold text-noir">
            {testimonial.name}
          </p>
          <p className="font-body text-xs text-expedition/60">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>
    </article>
  );
}
