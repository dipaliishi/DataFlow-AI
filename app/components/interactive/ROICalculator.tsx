'use client';

import { useState, useCallback, useEffect } from 'react';
import PremiumButton from './PremiumButton';

const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
const formatNumber = (val: number) => new Intl.NumberFormat('en-US').format(val);

export default function ROICalculator() {
  const [employees, setEmployees] = useState<number | ''>(50);
  const [hoursSaved, setHoursSaved] = useState<number | ''>(10);
  const [salary, setSalary] = useState<number | ''>(75000);
  
  const [isCalculating, setIsCalculating] = useState(false);
  const [results, setResults] = useState<{
    monthly: number;
    annual: number;
    roi: number;
    hours: number;
  } | null>(null);

  // Animated display values
  const [display, setDisplay] = useState({
    monthly: 0,
    annual: 0,
    roi: 0,
    hours: 0
  });

  const handleCalculate = useCallback(() => {
    if (!employees || !hoursSaved || !salary) return;
    setIsCalculating(true);
    
    setTimeout(() => {
      // Logic: 
      // Hourly rate = Salary / 2080
      // Annual Savings = Employees * Hours Saved * 52 * Hourly Rate
      const hourlyRate = salary / 2080;
      const annual = employees * hoursSaved * 52 * hourlyRate;
      const monthly = annual / 12;
      const totalHours = employees * hoursSaved * 52;
      
      // Assume software cost is $12,000/yr (Enterprise tier)
      const cost = 12000;
      const roi = ((annual - cost) / cost) * 100;

      setResults({ monthly, annual, roi, hours: totalHours });
      setIsCalculating(false);
    }, 800);
  }, [employees, hoursSaved, salary]);

  const handleReset = useCallback(() => {
    setEmployees(50);
    setHoursSaved(10);
    setSalary(75000);
    setResults(null);
    setDisplay({ monthly: 0, annual: 0, roi: 0, hours: 0 });
  }, []);

  // Number animation effect
  useEffect(() => {
    if (!results) return;

    let startTime: number | null = null;
    const duration = 1500; // 1.5s animation

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing out quint
      const easeOut = 1 - Math.pow(1 - progress, 5);

      setDisplay({
        monthly: results.monthly * easeOut,
        annual: results.annual * easeOut,
        roi: results.roi * easeOut,
        hours: results.hours * easeOut
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [results]);

  return (
    <section className="py-24 sm:py-32 bg-mint/10 relative" aria-labelledby="roi-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Inputs */}
          <div>
            <p className="font-body text-xs font-medium text-mint uppercase tracking-[0.2em] mb-4">
              Business Value
            </p>
            <h2 id="roi-heading" className="font-heading text-3xl sm:text-4xl font-bold text-noir tracking-tight mb-6">
              Calculate Your <span className="text-expedition">ROI</span>
            </h2>
            <p className="font-body text-base text-expedition/70 mb-10">
              See exactly how much time and capital your organization can save by automating data workflows.
            </p>

            <div className="space-y-6">
              <div>
                <label className="block font-heading text-sm font-bold text-noir mb-2">Number of Data Employees</label>
                <input 
                  type="number" 
                  value={employees} 
                  onChange={(e) => setEmployees(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-white border border-expedition/[0.1] rounded-lg px-4 py-3 font-body text-sm text-noir focus:outline-none focus:ring-2 focus:ring-forsythia"
                />
              </div>
              <div>
                <label className="block font-heading text-sm font-bold text-noir mb-2">Hours Saved Per Employee / Week</label>
                <input 
                  type="number" 
                  value={hoursSaved} 
                  onChange={(e) => setHoursSaved(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-white border border-expedition/[0.1] rounded-lg px-4 py-3 font-body text-sm text-noir focus:outline-none focus:ring-2 focus:ring-forsythia"
                />
              </div>
              <div>
                <label className="block font-heading text-sm font-bold text-noir mb-2">Average Annual Salary ($)</label>
                <input 
                  type="number" 
                  value={salary} 
                  onChange={(e) => setSalary(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-white border border-expedition/[0.1] rounded-lg px-4 py-3 font-body text-sm text-noir focus:outline-none focus:ring-2 focus:ring-forsythia"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <PremiumButton onClick={handleCalculate} isLoading={isCalculating} disabled={!employees || !hoursSaved || !salary}>
                  Calculate Savings
                </PremiumButton>
                <PremiumButton variant="outline" onClick={handleReset} disabled={!results}>
                  Reset
                </PremiumButton>
              </div>
            </div>
          </div>

          {/* Right: Outputs */}
          <div className="bg-noir rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-mint/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <h3 className="font-heading text-xl font-bold mb-10">Projected Impact</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div>
                <p className="font-body text-xs text-white/50 uppercase tracking-widest mb-2">Hours Saved (Annual)</p>
                <p className="font-heading text-4xl font-bold text-mint">
                  {formatNumber(Math.round(display.hours))}<span className="text-xl text-mint/50 ml-1">hrs</span>
                </p>
              </div>
              <div>
                <p className="font-body text-xs text-white/50 uppercase tracking-widest mb-2">Monthly Savings</p>
                <p className="font-heading text-4xl font-bold text-white">
                  {formatCurrency(display.monthly)}
                </p>
              </div>
              <div className="sm:col-span-2 pt-6 border-t border-white/10">
                <p className="font-body text-xs text-white/50 uppercase tracking-widest mb-2">Total Annual Savings</p>
                <p className="font-heading text-5xl sm:text-6xl font-bold text-forsythia">
                  {formatCurrency(display.annual)}
                </p>
              </div>
              <div className="sm:col-span-2">
                <div className="inline-flex items-center gap-3 bg-white/5 rounded-lg px-4 py-3 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-saffron animate-pulse" />
                  <span className="font-body text-sm text-white/80">Estimated ROI:</span>
                  <span className="font-heading text-lg font-bold text-saffron">+{formatNumber(Math.round(display.roi))}%</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
