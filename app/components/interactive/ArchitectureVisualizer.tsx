'use client';

import { useState, useCallback } from 'react';
import PremiumButton from './PremiumButton';

export default function ArchitectureVisualizer() {
  const [activeFlow, setActiveFlow] = useState<'idle' | 'full' | 'ai' | 'db'>('idle');

  const triggerFlow = useCallback((flow: 'full' | 'ai' | 'db') => {
    setActiveFlow('idle');
    // slight delay to reset CSS animations
    setTimeout(() => {
      setActiveFlow(flow);
    }, 50);
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden" aria-labelledby="arch-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 id="arch-heading" className="font-heading text-3xl sm:text-4xl font-bold text-noir tracking-tight mb-4">
              Enterprise <span className="text-expedition">Architecture</span>
            </h2>
            <p className="font-body text-base text-expedition/70 leading-relaxed">
              Built on a scalable microservices foundation. Watch how data securely flows through the neural engine.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <PremiumButton size="sm" variant={activeFlow === 'full' ? 'primary' : 'outline'} onClick={() => triggerFlow('full')}>
              Replay Full Flow
            </PremiumButton>
            <PremiumButton size="sm" variant={activeFlow === 'ai' ? 'primary' : 'secondary'} onClick={() => triggerFlow('ai')}>
              Highlight AI Engine
            </PremiumButton>
            <PremiumButton size="sm" variant={activeFlow === 'db' ? 'primary' : 'secondary'} onClick={() => triggerFlow('db')}>
              Highlight Database
            </PremiumButton>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="relative w-full aspect-[4/3] md:aspect-[2/1] bg-arctic rounded-3xl border border-expedition/[0.08] shadow-inner overflow-hidden flex items-center justify-center p-8">
          
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#114C5A 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

          {/* SVG Graph */}
          <svg className="w-full h-full max-w-4xl" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            
            {/* Base Paths */}
            <path d="M 150 250 L 350 250" stroke="#114C5A" strokeOpacity="0.1" strokeWidth="4" />
            <path d="M 350 250 C 450 250, 450 150, 550 150" stroke="#114C5A" strokeOpacity="0.1" strokeWidth="4" />
            <path d="M 350 250 C 450 250, 450 350, 550 350" stroke="#114C5A" strokeOpacity="0.1" strokeWidth="4" />
            <path d="M 550 150 L 750 150" stroke="#114C5A" strokeOpacity="0.1" strokeWidth="4" />
            <path d="M 550 350 L 750 350" stroke="#114C5A" strokeOpacity="0.1" strokeWidth="4" />
            <path d="M 750 150 L 850 250" stroke="#114C5A" strokeOpacity="0.1" strokeWidth="4" />
            <path d="M 750 350 L 850 250" stroke="#114C5A" strokeOpacity="0.1" strokeWidth="4" />

            {/* Animated Paths */}
            {(activeFlow === 'full' || activeFlow === 'ai') && (
              <>
                <path d="M 150 250 L 350 250" stroke="#FFC801" strokeWidth="4" className="animate-flow-dash-1" style={{ strokeDasharray: '40 200' }} />
                <path d="M 350 250 C 450 250, 450 150, 550 150" stroke="#FFC801" strokeWidth="4" className="animate-flow-dash-2" style={{ strokeDasharray: '40 220' }} />
                <path d="M 550 150 L 750 150" stroke="#FFC801" strokeWidth="4" className="animate-flow-dash-3" style={{ strokeDasharray: '40 200' }} />
              </>
            )}

            {(activeFlow === 'full' || activeFlow === 'db') && (
              <>
                <path d="M 150 250 L 350 250" stroke="#D9E8E2" strokeWidth="4" className="animate-flow-dash-1" style={{ strokeDasharray: '40 200' }} />
                <path d="M 350 250 C 450 250, 450 350, 550 350" stroke="#D9E8E2" strokeWidth="4" className="animate-flow-dash-2" style={{ strokeDasharray: '40 220' }} />
                <path d="M 550 350 L 750 350" stroke="#D9E8E2" strokeWidth="4" className="animate-flow-dash-3" style={{ strokeDasharray: '40 200' }} />
              </>
            )}

            {/* Nodes */}
            <g transform="translate(150, 250)">
              <rect x="-60" y="-30" width="120" height="60" rx="12" fill="#172B36" />
              <text x="0" y="5" fill="white" fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Frontend</text>
            </g>

            <g transform="translate(350, 250)">
              <circle cx="0" cy="0" r="40" fill="#114C5A" />
              <text x="0" y="5" fill="white" fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">API</text>
              {(activeFlow === 'full' || activeFlow === 'ai' || activeFlow === 'db') && (
                <circle cx="0" cy="0" r="48" fill="none" stroke="#FFC801" strokeWidth="2" className="animate-pulse-soft" />
              )}
            </g>

            <g transform="translate(550, 150)">
              <rect x="-70" y="-40" width="140" height="80" rx="16" fill="#FFC801" />
              <text x="0" y="5" fill="#172B36" fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">AI Engine</text>
              {(activeFlow === 'full' || activeFlow === 'ai') && (
                <rect x="-78" y="-48" width="156" height="96" rx="20" fill="none" stroke="#FFC801" strokeWidth="2" className="animate-pulse" />
              )}
            </g>

            <g transform="translate(550, 350)">
              <rect x="-60" y="-40" width="120" height="80" rx="8" fill="#D9E8E2" />
              <text x="0" y="5" fill="#172B36" fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Database</text>
              {(activeFlow === 'full' || activeFlow === 'db') && (
                <rect x="-68" y="-48" width="136" height="96" rx="12" fill="none" stroke="#114C5A" strokeWidth="2" className="animate-pulse" />
              )}
            </g>

            <g transform="translate(750, 150)">
              <rect x="-50" y="-30" width="100" height="60" rx="12" fill="#172B36" />
              <text x="0" y="5" fill="white" fontSize="12" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Analytics</text>
            </g>

            <g transform="translate(750, 350)">
              <rect x="-50" y="-30" width="100" height="60" rx="12" fill="#172B36" />
              <text x="0" y="5" fill="white" fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Storage</text>
            </g>

            <g transform="translate(850, 250)">
              <circle cx="0" cy="0" r="30" fill="#114C5A" />
              <text x="0" y="5" fill="white" fontSize="12" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Output</text>
            </g>

          </svg>

        </div>
      </div>
    </section>
  );
}
