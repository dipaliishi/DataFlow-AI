import Link from 'next/link';
import { ChevronRightIcon } from '@/app/components/icons';
import AITerminal from './hero/AITerminal';
import DataFlowVisualization from './hero/DataFlowVisualization';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-arctic pt-18"
      aria-label="Hero section"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden="true">
          <defs>
            <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#114C5A" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>

        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 right-[10%] w-72 h-72 rounded-full bg-mint/40 animate-float" />
        <div className="absolute bottom-1/4 right-[20%] w-48 h-48 rounded-full bg-forsythia/10 animate-float stagger-3" />
        <div className="absolute top-1/3 right-[30%] w-2 h-2 rounded-full bg-forsythia animate-pulse-soft" />
        <div className="absolute top-1/2 right-[15%] w-1.5 h-1.5 rounded-full bg-saffron animate-pulse-soft stagger-2" />
        <div className="absolute bottom-1/3 right-[25%] w-2.5 h-2.5 rounded-full bg-expedition/30 animate-pulse-soft stagger-4" />

        {/* Decorative lines */}
        <svg className="absolute top-[20%] right-[8%] w-64 h-64 opacity-10" aria-hidden="true">
          <line x1="0" y1="0" x2="256" y2="256" stroke="#114C5A" strokeWidth="1" />
          <line x1="256" y1="0" x2="0" y2="256" stroke="#114C5A" strokeWidth="1" />
          <circle cx="128" cy="128" r="80" fill="none" stroke="#114C5A" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-2xl animate-fade-in-up">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full bg-mint/60 px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-forsythia" />
              <span className="font-body text-xs font-medium text-expedition tracking-wider uppercase">
                AI-Powered Platform
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-noir leading-[1.1] tracking-tight">
              Automate Your{' '}
              <span className="relative inline-block">
                Data
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-forsythia/30 -z-10" />
              </span>{' '}
              Workflows
            </h1>

            {/* Supporting Text */}
            <p className="mt-6 font-body text-lg text-expedition/80 max-w-lg leading-relaxed">
              Transform raw data into actionable intelligence. Build, deploy, and monitor
              AI-powered automation pipelines — without writing a single line of code.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-lg bg-forsythia px-7 py-3.5 font-body text-sm font-semibold text-noir hover:bg-saffron transition-colors duration-200 shadow-sm"
              >
                Start Free Trial
                <ChevronRightIcon size={16} />
              </Link>
              <Link
                href="#workflow"
                className="inline-flex items-center gap-2 rounded-lg border border-expedition/20 px-7 py-3.5 font-body text-sm font-semibold text-noir hover:border-expedition/40 hover:bg-mint/30 transition-all duration-200"
              >
                See How It Works
              </Link>
            </div>

            {/* Metrics */}
            <div className="mt-14 flex items-center gap-8 sm:gap-12">
              <div className="animate-fade-in stagger-1">
                <p className="font-heading text-2xl sm:text-3xl font-bold text-noir">2.4B+</p>
                <p className="font-body text-xs text-expedition/60 mt-1">Records Processed</p>
              </div>
              <div className="w-px h-10 bg-expedition/10" />
              <div className="animate-fade-in stagger-2">
                <p className="font-heading text-2xl sm:text-3xl font-bold text-noir">99.99%</p>
                <p className="font-body text-xs text-expedition/60 mt-1">Uptime SLA</p>
              </div>
              <div className="w-px h-10 bg-expedition/10" />
              <div className="animate-fade-in stagger-3">
                <p className="font-heading text-2xl sm:text-3xl font-bold text-noir">200+</p>
                <p className="font-body text-xs text-expedition/60 mt-1">Integrations</p>
              </div>
            </div>
          </div>

          {/* Right — Interactive AI Experience */}
          <div className="hidden lg:flex relative items-center justify-center animate-fade-in stagger-3 min-h-[500px]">
            {/* Background SVG Visualization */}
            <DataFlowVisualization />

            {/* Foreground Terminal */}
            <div className="relative z-10 w-full animate-float">
              <AITerminal />

              {/* Floating badge top */}
              <div className="absolute -top-6 -right-6 bg-white rounded-xl border border-expedition/[0.06] px-4 py-3 shadow-xl animate-float stagger-2">
                <p className="font-heading text-sm font-bold text-noir">+47%</p>
                <p className="font-body text-[10px] text-expedition/60">Efficiency</p>
              </div>

              {/* Floating badge bottom */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl border border-expedition/[0.06] px-4 py-3 shadow-xl animate-float stagger-4">
                <p className="font-heading text-sm font-bold text-forsythia">AI Ready</p>
                <p className="font-body text-[10px] text-expedition/60">Models deployed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
