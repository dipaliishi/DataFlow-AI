import Link from 'next/link';
import { ChevronRightIcon } from '@/app/components/icons';

export default function CTA() {
  return (
    <section
      className="py-24 sm:py-32 bg-noir relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-forsythia/[0.04]" />
        {/* Grid dots */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden="true">
          <defs>
            <pattern id="cta-dots" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="16" cy="16" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-dots)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <p className="font-body text-xs font-medium text-forsythia uppercase tracking-[0.2em] mb-6">
          Get Started Today
        </p>

        <h2
          id="cta-heading"
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance mx-auto max-w-3xl"
        >
          Ready to automate your{' '}
          <span className="text-forsythia">data workflows</span>?
        </h2>

        <p className="mt-6 font-body text-base sm:text-lg text-white/60 max-w-xl mx-auto leading-relaxed">
          Join 1,200+ companies that trust DataFlow AI to power their data automation. Start your free trial today.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-lg bg-forsythia px-8 py-4 font-body text-sm font-semibold text-noir hover:bg-saffron transition-colors duration-200"
          >
            Start Free Trial
            <ChevronRightIcon size={16} />
          </Link>
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-8 py-4 font-body text-sm font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-all duration-200"
          >
            Talk to Sales
          </Link>
        </div>

        <p className="mt-8 font-body text-xs text-white/40">
          No credit card required &middot; 14-day free trial &middot; Cancel anytime
        </p>
      </div>
    </section>
  );
}
