'use client';

import { useState, useCallback, useEffect } from 'react';
import PremiumButton from './PremiumButton';

const METRICS_CONFIG = [
  { id: 'cpu', name: 'CPU Utilization', max: 100, unit: '%' },
  { id: 'mem', name: 'Memory Allocation', max: 64, unit: 'GB' },
  { id: 'queue', name: 'Request Queue', max: 5000, unit: 'reqs' },
  { id: 'net', name: 'Network I/O', max: 10, unit: 'Gbps' },
];

export default function PerformanceSimulator() {
  const [testState, setTestState] = useState<'idle' | 'stressing' | 'optimizing'>('idle');
  
  // Real values
  const [metrics, setMetrics] = useState({
    cpu: 24,
    mem: 16,
    queue: 120,
    net: 1.2
  });

  // Simulation Loop for subtle fluctuation
  useEffect(() => {
    if (testState === 'stressing') return; // Fixed by stress handler

    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpu: Math.max(10, Math.min(100, prev.cpu + (Math.random() - 0.5) * 5)),
        mem: Math.max(12, Math.min(64, prev.mem + (Math.random() - 0.5) * 2)),
        queue: Math.max(50, Math.min(5000, prev.queue + (Math.random() - 0.5) * 40)),
        net: Math.max(0.5, Math.min(10, prev.net + (Math.random() - 0.5) * 0.5))
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [testState]);

  const handleStressTest = useCallback(() => {
    setTestState('stressing');
    
    // Instantly spike
    setMetrics({
      cpu: 98,
      mem: 61,
      queue: 4850,
      net: 9.8
    });

    // Fluctuate high
    const interval = setInterval(() => {
      setMetrics({
        cpu: 95 + Math.random() * 5,
        mem: 58 + Math.random() * 5,
        queue: 4500 + Math.random() * 500,
        net: 9.0 + Math.random() * 1.0
      });
    }, 500);

    // Auto clear after 10s if not optimized
    setTimeout(() => clearInterval(interval), 10000);
  }, []);

  const handleOptimize = useCallback(() => {
    setTestState('optimizing');
    
    // Simulate AI balancing load rapidly
    setTimeout(() => {
      setMetrics({
        cpu: 35,
        mem: 24,
        queue: 500,
        net: 3.5
      });
      setTimeout(() => setTestState('idle'), 1000);
    }, 800);
  }, []);

  const handleReset = useCallback(() => {
    setTestState('idle');
    setMetrics({ cpu: 24, mem: 16, queue: 120, net: 1.2 });
  }, []);

  const getPercentage = (id: string, val: number) => {
    const config = METRICS_CONFIG.find(m => m.id === id);
    if (!config) return 0;
    return Math.min(100, Math.max(0, (val / config.max) * 100));
  };

  const getColor = (pct: number) => {
    if (pct > 90) return 'bg-[#FF5F56]'; // Red
    if (pct > 70) return 'bg-[#FFBD2E]'; // Yellow
    return 'bg-mint'; // Brand mint
  };

  return (
    <section className="py-24 sm:py-32 bg-white relative" aria-labelledby="perf-heading">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <p className="font-body text-xs font-medium text-forsythia uppercase tracking-[0.2em] mb-4">
            Auto-Scaling
          </p>
          <h2 id="perf-heading" className="font-heading text-3xl sm:text-4xl font-bold text-noir tracking-tight">
            Performance <span className="text-expedition">Simulator</span>
          </h2>
          <p className="mt-4 font-body text-base text-expedition/70">
            Watch our engine automatically balance resources under extreme load.
          </p>
        </div>

        <div className="bg-noir rounded-2xl border border-expedition/[0.08] shadow-2xl overflow-hidden p-8 sm:p-12">
          
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-12">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <PremiumButton 
                variant="danger" 
                onClick={handleStressTest}
                disabled={testState === 'stressing'}
                className="w-full sm:w-auto"
              >
                Launch Stress Test
              </PremiumButton>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <PremiumButton 
                variant="primary" 
                onClick={handleOptimize}
                isLoading={testState === 'optimizing'}
                disabled={testState !== 'stressing'}
                className="w-full sm:w-auto"
              >
                Auto-Optimize
              </PremiumButton>
              <PremiumButton 
                variant="outline" 
                onClick={handleReset}
                disabled={testState === 'idle'}
                className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10"
              >
                Reset
              </PremiumButton>
            </div>
          </div>

          <div className="space-y-8">
            {METRICS_CONFIG.map((metric) => {
              const val = metrics[metric.id as keyof typeof metrics];
              const pct = getPercentage(metric.id, val);
              const colorClass = getColor(pct);

              return (
                <div key={metric.id}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="font-heading text-sm font-bold text-white tracking-wide">{metric.name}</span>
                    <span className="font-mono text-sm text-white/80">
                      {val.toFixed(metric.id === 'net' ? 1 : 0)} <span className="text-white/40">{metric.unit}</span>
                    </span>
                  </div>
                  <div className="h-4 bg-white/10 rounded-full overflow-hidden relative">
                    {/* Tick marks */}
                    <div className="absolute inset-0 flex justify-between px-1 pointer-events-none opacity-20">
                      {[1,2,3,4].map(i => <div key={i} className="w-px h-full bg-white" />)}
                    </div>
                    {/* Fill */}
                    <div 
                      className={`h-full ${colorClass} transition-all ease-out ${testState === 'stressing' ? 'duration-100' : 'duration-1000'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
