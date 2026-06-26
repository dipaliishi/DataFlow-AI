'use client';

import { useState } from 'react';
import { useScrollPosition } from '@/app/hooks/useScrollPosition';
import { NAV_LINKS } from '@/app/constants/data';
import Link from 'next/link';
import { MenuIcon, XMarkIcon, ChevronRightIcon } from '@/app/components/icons';
import { cn } from '@/app/lib/utils';

export default function Navbar() {
  const isScrolled = useScrollPosition(50);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-arctic/95 backdrop-blur-sm border-b border-mint shadow-sm'
          : 'bg-transparent'
      )}
    >
      <nav
        className="mx-auto max-w-7xl px-6 lg:px-8"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex h-18 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-xl font-bold text-noir tracking-tight"
            aria-label="DataFlow AI Home"
          >
            <span className="flex items-center justify-center w-8 h-8 bg-forsythia rounded-lg">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3 9h4l2-5 2 8 2-5h4" stroke="#172B36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            DataFlow<span className="text-forsythia">.</span>AI
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-body text-sm text-expedition hover:text-noir transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="#"
              className="font-body text-sm text-expedition hover:text-noir transition-colors duration-200"
            >
              Sign In
            </Link>
            <Link
              href="#pricing"
              className="inline-flex items-center gap-1.5 rounded-lg bg-forsythia px-5 py-2.5 font-body text-sm font-semibold text-noir hover:bg-saffron transition-colors duration-200"
            >
              Get Started
              <ChevronRightIcon size={14} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 text-noir"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <XMarkIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={cn(
            'lg:hidden overflow-hidden transition-all duration-300',
            isMobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
          )}
          role="menu"
        >
          <div className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-body text-base text-expedition hover:text-noir hover:bg-mint/50 px-4 py-3 rounded-lg transition-colors duration-200"
                role="menuitem"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3 px-4">
              <Link
                href="#"
                className="font-body text-sm text-center text-expedition hover:text-noir py-2.5"
              >
                Sign In
              </Link>
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-forsythia px-5 py-3 font-body text-sm font-semibold text-noir hover:bg-saffron transition-colors duration-200"
              >
                Get Started
                <ChevronRightIcon size={14} />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
