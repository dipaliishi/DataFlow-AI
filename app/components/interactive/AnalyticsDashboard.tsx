'use client';

import { useState, useEffect, useCallback, memo } from 'react';
import PremiumButton from './PremiumButton';

// Utility to format numbers with commas
const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

// Extracted Metric Card for performance
const MetricCard = memo(function MetricCard({
  title,
  value,
  prefix = '',
  suffix = '',
  trend,
  color,
  isSimulating
}: {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  trend: string;
  color: string;
  isSimulating: boolean;
}) {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-expedition/[0.06] shadow-sm flex flex-col relative overflow-hidden group hover:border-expedition/20 transition-colors">
      <p className="font-body text-xs font-semibold text-expedition/60 uppercase tracking-widest mb-2">
        {title}
      </p>
      <div className="flex items-end gap-2 mt-auto">
        <h3 className="font-heading text-3xl font-bold text-noir tracking-tight">
          {prefix}{formatNumber(value)}{suffix}
        </h3>
        <span className={`font-body text-xs font-medium mb-1 ${isSimulating ? 'text-saffron animate-pulse' : 'text-mint'}`}>
          {trend}
        </span>
      </div>
      
      {/* Decorative progress bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-expedition/[0.03]">
        <div 
          className={`h-full ${color} transition-all duration-500 ease-out`} 
          style={{ width: `${Math.min(100, Math.max(10, (value % 100)))}%` }} 
        />
      </div>
      
      {/* Simulation glow */}
      {isSimulating && (
        <div className={`absolute -right-4 -top-4 w-16 h-16 ${color} opacity-10 rounded-full blur-xl animate-pulse`} />
      )}
    </div>
  );
});

export default function AnalyticsDashboard() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [metrics, setMetrics] = useState({
    requests: 124500,
    workflows: 842,
    aiCalls: 45200,
    latency: 124,
    savings: 8450
  });

  const handleSimulate = useCallback(() => {
    setIsSimulating((prev) => !prev);
  }, []);

  const handleRefresh = useCallback(() => {
    // Reset to base numbers with a slight random variation
    setMetrics({
      requests: 124000 + Math.floor(Math.random() * 1000),
      workflows: 840 + Math.floor(Math.random() * 10),
      aiCalls: 45000 + Math.floor(Math.random() * 500),
      latency: 120 + Math.floor(Math.random() * 10),
      savings: 8400 + Math.floor(Math.random() * 100)
    });
  }, []);

  const [isExporting, setIsExporting] = useState(false);
  const handleExport = useCallback(() => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 1500);
  }, []);

  // Simulation Loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setMetrics((prev) => ({
          requests: prev.requests + Math.floor(Math.random() * 50),
          workflows: prev.workflows + (Math.random() > 0.8 ? 1 : 0), // slow increment
          aiCalls: prev.aiCalls + Math.floor(Math.random() * 20),
          latency: 110 + Math.floor(Math.random() * 30), // fluctuates
          savings: prev.savings + Math.floor(Math.random() * 5)
        }));
      }, 300); // 300ms update tick
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  return (
    <section className="py-24 sm:py-32 bg-arctic/50 relative" aria-labelledby="analytics-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-body text-xs font-medium text-mint uppercase tracking-[0.2em] mb-4">
              Real-Time Insight
            </p>
            <h2 id="analytics-heading" className="font-heading text-3xl sm:text-4xl font-bold text-noir tracking-tight">
              Live <span className="text-expedition">Analytics Dashboard</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <PremiumButton 
              variant="secondary" 
              size="sm" 
              onClick={handleRefresh}
              disabled={isSimulating}
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>}
            >
              Refresh
            </PremiumButton>
            <PremiumButton 
              variant={isSimulating ? "danger" : "primary"} 
              size="sm" 
              onClick={handleSimulate}
            >
              {isSimulating ? 'Stop Traffic' : 'Simulate Traffic'}
            </PremiumButton>
            <PremiumButton 
              variant="outline" 
              size="sm" 
              onClick={handleExport}
              isLoading={isExporting}
            >
              Export Report
            </PremiumButton>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <MetricCard 
            title="Total Requests" 
            value={metrics.requests} 
            trend="+12%" 
            color="bg-forsythia" 
            isSimulating={isSimulating} 
          />
          <MetricCard 
            title="Active Workflows" 
            value={metrics.workflows} 
            trend="+3" 
            color="bg-mint" 
            isSimulating={isSimulating} 
          />
          <MetricCard 
            title="AI Model Calls" 
            value={metrics.aiCalls} 
            trend="+8.4%" 
            color="bg-saffron" 
            isSimulating={isSimulating} 
          />
          <MetricCard 
            title="Avg Latency" 
            value={metrics.latency} 
            suffix="ms"
            trend={metrics.latency > 130 ? 'High' : 'Stable'} 
            color={metrics.latency > 130 ? 'bg-saffron' : 'bg-expedition'} 
            isSimulating={isSimulating} 
          />
          <MetricCard 
            title="Cost Savings" 
            value={metrics.savings} 
            prefix="$"
            trend="+24%" 
            color="bg-forsythia" 
            isSimulating={isSimulating} 
          />
        </div>

      </div>
    </section>
  );
}
