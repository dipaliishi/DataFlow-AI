import Link from 'next/link';
import { FOOTER_LINKS } from '@/app/constants/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-noir border-t border-white/[0.06]" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 font-heading text-xl font-bold text-white tracking-tight"
              aria-label="DataFlow AI Home"
            >
              <span className="flex items-center justify-center w-8 h-8 bg-forsythia rounded-lg">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M3 9h4l2-5 2 8 2-5h4" stroke="#172B36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              DataFlow<span className="text-forsythia">.</span>AI
            </Link>
            <p className="mt-4 font-body text-sm text-white/50 max-w-xs leading-relaxed">
              AI-powered data automation platform. Transform raw data into actionable intelligence at enterprise scale.
            </p>
          </div>

          {/* Link Groups */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="font-heading text-xs font-semibold text-white/80 uppercase tracking-[0.15em] mb-5">
                {group.title}
              </h3>
              <ul className="space-y-3" role="list">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-body text-sm text-white/40 hover:text-white/70 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">
            &copy; {currentYear} DataFlow AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="font-body text-xs text-white/30 hover:text-white/60 transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="font-body text-xs text-white/30 hover:text-white/60 transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
