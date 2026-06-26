import { TRUSTED_COMPANIES } from '@/app/constants/data';

export default function TrustedCompanies() {
  return (
    <section
      className="relative py-16 bg-arctic border-y border-expedition/[0.04] overflow-hidden"
      aria-label="Trusted by leading companies"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="font-body text-xs text-center text-expedition/50 uppercase tracking-[0.2em] mb-10">
          Trusted by forward-thinking teams
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-arctic to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-arctic to-transparent z-10" />

        {/* Scrolling track */}
        <div className="overflow-hidden">
          <div className="marquee-track">
            {/* Duplicate for seamless loop */}
            {[...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES].map((company, index) => (
              <div
                key={`${company}-${index}`}
                className="flex-shrink-0 flex items-center justify-center mx-12"
              >
                <span className="font-heading text-xl font-bold text-expedition/20 tracking-wider select-none whitespace-nowrap">
                  {company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
