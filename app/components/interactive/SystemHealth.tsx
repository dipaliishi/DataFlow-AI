'use client';

import { useState, useCallback } from 'react';
import PremiumButton from './PremiumButton';

type ServiceStatus = 'operational' | 'checking' | 'degraded';

type Service = {
  id: string;
  name: string;
  type: string;
  latency: number;
  status: ServiceStatus;
};

const INITIAL_SERVICES: Service[] = [
  { id: 'api', name: 'Core API Services', type: 'API', latency: 45, status: 'operational' },
  { id: 'db', name: 'PostgreSQL Database', type: 'Database', latency: 12, status: 'operational' },
  { id: 'ai', name: 'Neural Engine Cluster', type: 'AI Models', latency: 124, status: 'operational' },
  { id: 'queue', name: 'Message Queue', type: 'Queue', latency: 8, status: 'operational' },
  { id: 'storage', name: 'Blob Storage', type: 'Storage', latency: 32, status: 'operational' },
  { id: 'auth', name: 'Identity Provider', type: 'Authentication', latency: 65, status: 'operational' },
];

export default function SystemHealth() {
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);

  const runDiagnostics = useCallback(() => {
    setIsDiagnosing(true);
    
    // Reset all to checking
    setServices(prev => prev.map(s => ({ ...s, status: 'checking' })));

    // Sequential resolution
    INITIAL_SERVICES.forEach((service, index) => {
      setTimeout(() => {
        setServices(prev => prev.map(s => {
          if (s.id === service.id) {
            return {
              ...s,
              status: 'operational',
              latency: Math.max(5, s.latency + Math.floor((Math.random() - 0.5) * 20))
            };
          }
          return s;
        }));

        if (index === INITIAL_SERVICES.length - 1) {
          setTimeout(() => setIsDiagnosing(false), 500);
        }
      }, 500 + index * 400); // Staggered delays
    });
  }, []);

  const handleRestart = useCallback(() => {
    setIsRestarting(true);
    setServices(prev => prev.map(s => ({ ...s, status: 'checking', latency: 0 })));
    
    setTimeout(() => {
      setServices(prev => prev.map(s => ({ ...s, status: 'operational', latency: s.latency + Math.floor(Math.random() * 10) })));
      setIsRestarting(false);
    }, 2500);
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-arctic/30 relative" aria-labelledby="health-heading">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <h2 id="health-heading" className="font-heading text-3xl sm:text-4xl font-bold text-noir tracking-tight mb-4">
              Live <span className="text-expedition">System Health</span>
            </h2>
            <p className="font-body text-base text-expedition/70">
              Enterprise-grade reliability across all infrastructure layers.
            </p>
          </div>
          
          <div className="flex gap-3">
            <PremiumButton 
              variant="outline" 
              onClick={handleRestart}
              isLoading={isRestarting}
              disabled={isDiagnosing}
            >
              Restart Services
            </PremiumButton>
            <PremiumButton 
              onClick={runDiagnostics}
              isLoading={isDiagnosing}
              disabled={isRestarting}
            >
              Run Diagnostics
            </PremiumButton>
          </div>
        </div>

        {/* Services List */}
        <div className="bg-white rounded-2xl border border-expedition/[0.08] shadow-sm overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-arctic border-b border-expedition/[0.08] font-body text-xs font-bold text-expedition/50 uppercase tracking-widest hidden sm:grid">
            <div className="col-span-5">Service</div>
            <div className="col-span-3">Type</div>
            <div className="col-span-2 text-right">Latency</div>
            <div className="col-span-2 text-right">Status</div>
          </div>

          <div className="divide-y divide-expedition/[0.04]">
            {services.map((service) => (
              <div key={service.id} className="grid grid-cols-1 sm:grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-mint/5 transition-colors">
                
                {/* Service Name */}
                <div className="col-span-5 flex items-center gap-3">
                  <div className="relative flex h-3 w-3">
                    {service.status === 'operational' && (
                      <>
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </>
                    )}
                    {service.status === 'checking' && (
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-saffron animate-pulse"></span>
                    )}
                  </div>
                  <span className="font-heading text-sm font-bold text-noir">{service.name}</span>
                </div>

                {/* Type */}
                <div className="col-span-3 font-body text-sm text-expedition/60 hidden sm:block">
                  {service.type}
                </div>

                {/* Latency */}
                <div className="col-span-2 sm:text-right font-mono text-sm">
                  {service.status === 'checking' ? (
                    <span className="text-expedition/30">-- ms</span>
                  ) : (
                    <span className={`${service.latency > 100 ? 'text-saffron' : 'text-expedition'}`}>
                      {service.latency}ms
                    </span>
                  )}
                </div>

                {/* Status */}
                <div className="col-span-2 flex sm:justify-end">
                  <span className={`
                    inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                    ${service.status === 'operational' ? 'bg-mint/30 text-emerald-700' : 'bg-saffron/20 text-saffron'}
                  `}>
                    {service.status === 'checking' ? 'Checking...' : 'Operational'}
                  </span>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
