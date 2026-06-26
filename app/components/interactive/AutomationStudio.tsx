'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import PremiumButton from './PremiumButton';

// Mock Workflow Definition
const STUDIO_NODES = [
  { id: 'trigger', label: 'Email Received', type: 'trigger', x: 50, y: 150 },
  { id: 'extract', label: 'AI Data Extraction', type: 'ai', x: 250, y: 150 },
  { id: 'condition', label: 'Check Priority', type: 'logic', x: 450, y: 150 },
  { id: 'db', label: 'Update CRM', type: 'action', x: 650, y: 80 },
  { id: 'slack', label: 'Slack Alert', type: 'action', x: 650, y: 220 },
];

const STUDIO_EDGES = [
  { from: 'trigger', to: 'extract' },
  { from: 'extract', to: 'condition' },
  { from: 'condition', to: 'db' },
  { from: 'condition', to: 'slack' },
];

const AVAILABLE_SYSTEMS = ['CRM', 'Email', 'Slack', 'Google Sheets', 'Database', 'AI Agent'];

export default function AutomationStudio() {
  const [runState, setRunState] = useState<'idle' | 'running' | 'paused' | 'completed'>('idle');
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [executionLog, setExecutionLog] = useState<{ time: string; msg: string }[]>([]);
  const [progress, setProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  // Simulation ref
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 3 });
    setExecutionLog((prev) => [...prev, { time, msg }]);
  };

  const runSimulation = useCallback(() => {
    setRunState('running');
    setProgress(0);
    setExecutionLog([]);
    addLog('System: Initializing workflow execution...');

    let step = 0;
    const sequence = [
      { node: 'trigger', msg: 'Trigger activated: New High-Priority Email', delay: 1000 },
      { node: 'extract', msg: 'AI Agent: Extracting structured JSON from unstructured text.', delay: 2500 },
      { node: 'condition', msg: 'Logic Gate: Evaluating priority threshold > 0.8', delay: 4000 },
      { node: 'db', msg: 'Action: Salesforce CRM record updated successfully.', delay: 5500 },
      { node: 'slack', msg: 'Action: #urgent-alerts Slack notification dispatched.', delay: 6000 },
    ];

    sequence.forEach((item, index) => {
      setTimeout(() => {
        if (runState === 'paused') return; // simplistic pause check
        setActiveNode(item.node);
        addLog(item.msg);
        setProgress(((index + 1) / sequence.length) * 100);

        if (index === sequence.length - 1) {
          setTimeout(() => {
            setRunState('completed');
            setActiveNode(null);
            addLog('System: Workflow completed successfully.');
          }, 1000);
        }
      }, item.delay);
    });
  }, [runState]);

  const handleReset = () => {
    setRunState('idle');
    setActiveNode(null);
    setExecutionLog([]);
    setProgress(0);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      // Create a fake JSON download
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ nodes: STUDIO_NODES, edges: STUDIO_EDGES }, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", "workflow_export.json");
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
      setIsExporting(false);
    }, 1000);
  };

  return (
    <section className="py-24 sm:py-32 bg-noir relative text-white overflow-hidden" aria-labelledby="studio-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-body text-xs font-medium text-mint uppercase tracking-[0.2em] mb-4">
            Advanced Tooling
          </p>
          <h2 id="studio-heading" className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
            Automation <span className="text-forsythia">Studio</span>
          </h2>
          <p className="mt-4 font-body text-base text-white/60">
            Build, test, and deploy enterprise-grade data pipelines visually.
          </p>
        </div>

        {/* Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[600px]">
          
          {/* Left: Available Systems */}
          <div className="hidden lg:flex lg:col-span-2 flex-col bg-white/5 border border-white/10 rounded-2xl p-4 overflow-y-auto">
            <h3 className="font-heading text-xs font-bold text-white/50 uppercase tracking-widest mb-4">Integrations</h3>
            <div className="space-y-2">
              {AVAILABLE_SYSTEMS.map((sys) => (
                <div key={sys} className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg font-body text-xs text-white/80 cursor-grab transition-colors">
                  <span className="mr-2 text-forsythia">∷</span> {sys}
                </div>
              ))}
            </div>
          </div>

          {/* Center: Workflow Canvas */}
          <div className="lg:col-span-7 bg-[#0a1217] border border-white/10 rounded-2xl relative overflow-hidden flex flex-col">
            
            {/* Canvas Toolbar */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-3">
                <PremiumButton 
                  size="sm" 
                  onClick={runState === 'idle' || runState === 'completed' ? runSimulation : handleReset}
                  variant={runState === 'running' ? 'danger' : 'primary'}
                >
                  {runState === 'running' ? 'Stop' : runState === 'completed' ? 'Replay' : 'Run Workflow'}
                </PremiumButton>
                {runState !== 'idle' && (
                  <PremiumButton size="sm" variant="outline" onClick={handleReset} className="border-white/20 text-white hover:bg-white/10">
                    Reset
                  </PremiumButton>
                )}
              </div>
              <PremiumButton size="sm" variant="outline" onClick={handleExport} isLoading={isExporting} className="border-white/20 text-white hover:bg-white/10">
                Export JSON
              </PremiumButton>
            </div>

            {/* Canvas Area */}
            <div className="flex-1 relative bg-[url('/grid.svg')] bg-center opacity-90 overflow-hidden">
              
              {/* SVG Edges */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                <path d="M 180 174 L 250 174" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="2" fill="none" />
                <path d="M 380 174 L 450 174" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="2" fill="none" />
                <path d="M 580 174 C 610 174, 620 104, 650 104" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="2" fill="none" />
                <path d="M 580 174 C 610 174, 620 244, 650 244" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="2" fill="none" />

                {/* Animated Flow Lines (only when running) */}
                {runState === 'running' && (
                  <>
                    <path d="M 180 174 L 250 174" stroke="#FFC801" strokeWidth="2" fill="none" className="animate-flow-dash-1" style={{ strokeDasharray: '20 100' }} />
                    <path d="M 380 174 L 450 174" stroke="#D9E8E2" strokeWidth="2" fill="none" className="animate-flow-dash-2" style={{ strokeDasharray: '20 100' }} />
                    <path d="M 580 174 C 610 174, 620 104, 650 104" stroke="#FFC801" strokeWidth="2" fill="none" className="animate-flow-dash-3" style={{ strokeDasharray: '20 150' }} />
                    <path d="M 580 174 C 610 174, 620 244, 650 244" stroke="#FF9932" strokeWidth="2" fill="none" className="animate-flow-dash-1" style={{ strokeDasharray: '20 150' }} />
                  </>
                )}
              </svg>

              {/* Nodes */}
              {STUDIO_NODES.map((node) => {
                const isActive = activeNode === node.id;
                const isPassed = runState === 'completed' || (runState === 'running' && executionLog.some(l => l.msg.includes(node.label) || l.msg.includes(node.type === 'trigger' ? 'Trigger' : ''))); // Simplistic passed check for visual
                
                return (
                  <div 
                    key={node.id}
                    className={`
                      absolute w-[130px] p-3 rounded-xl border backdrop-blur-md transition-all duration-300 shadow-xl
                      ${isActive ? 'border-forsythia bg-forsythia/10 scale-105 z-10' : 'border-white/10 bg-white/5 scale-100 z-0'}
                    `}
                    style={{ left: node.x, top: node.y }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-forsythia animate-pulse' : 'bg-white/30'}`} />
                      <span className="font-heading text-[10px] text-white/50 uppercase tracking-wider">{node.type}</span>
                    </div>
                    <p className={`font-body text-xs font-medium ${isActive ? 'text-white' : 'text-white/80'}`}>
                      {node.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-white/5">
              <div className="h-full bg-forsythia transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
            </div>

          </div>

          {/* Right: Execution Log */}
          <div className="lg:col-span-3 bg-[#0a1217] border border-white/10 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-4 border-b border-white/10 bg-white/5">
              <h3 className="font-heading text-xs font-bold text-white/50 uppercase tracking-widest">Execution Log</h3>
            </div>
            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-3 font-mono text-[10px] sm:text-xs">
              {executionLog.length === 0 ? (
                <p className="text-white/30 italic">No execution history. Click 'Run Workflow' to start.</p>
              ) : (
                executionLog.map((log, i) => (
                  <div key={i} className="animate-fade-in-up">
                    <span className="text-white/30 mr-2">[{log.time}]</span>
                    <span className={`${log.msg.includes('successfully') ? 'text-mint' : log.msg.includes('Error') ? 'text-red-400' : 'text-white/80'}`}>
                      {log.msg}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
