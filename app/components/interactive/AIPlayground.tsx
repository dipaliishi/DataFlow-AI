'use client';

import { useState, useCallback, useRef } from 'react';
import PremiumButton from './PremiumButton';

const MOCK_WORKFLOW_NODES = [
  { id: '1', label: 'Trigger: Form Submit', color: 'bg-forsythia', delay: 0 },
  { id: '2', label: 'AI Data Extraction', color: 'bg-saffron', delay: 400 },
  { id: '3', label: 'Format Validation', color: 'bg-mint', delay: 800 },
  { id: '4', label: 'Update Database', color: 'bg-expedition text-white', delay: 1200 },
];

export default function AIPlayground() {
  const [inputText, setInputText] = useState('');
  const [status, setStatus] = useState<'idle' | 'generating' | 'generated' | 'optimizing'>('idle');
  const [showReasoning, setShowReasoning] = useState(false);
  const [visibleNodes, setVisibleNodes] = useState<string[]>([]);
  
  // Handlers
  const handleGenerate = useCallback(() => {
    if (!inputText.trim()) return;
    setStatus('generating');
    setVisibleNodes([]);
    setShowReasoning(false);

    // Simulate AI generation process
    setTimeout(() => {
      setStatus('generated');
      // Reveal nodes progressively
      MOCK_WORKFLOW_NODES.forEach((node) => {
        setTimeout(() => {
          setVisibleNodes((prev) => [...prev, node.id]);
        }, node.delay);
      });
    }, 1500);
  }, [inputText]);

  const handleOptimize = useCallback(() => {
    setStatus('optimizing');
    setTimeout(() => {
      setStatus('generated');
      // Simulate optimization by re-triggering animation or showing a badge
      setVisibleNodes([]);
      MOCK_WORKFLOW_NODES.forEach((node) => {
        setTimeout(() => {
          setVisibleNodes((prev) => [...prev, node.id]);
        }, node.delay / 2); // Faster reveal
      });
    }, 1000);
  }, []);

  const handleClear = useCallback(() => {
    setInputText('');
    setStatus('idle');
    setVisibleNodes([]);
    setShowReasoning(false);
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden" aria-labelledby="playground-heading">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-body text-xs font-medium text-saffron uppercase tracking-[0.2em] mb-4">
            Interactive Module
          </p>
          <h2 id="playground-heading" className="font-heading text-3xl sm:text-4xl font-bold text-noir tracking-tight">
            AI <span className="text-expedition">Playground</span>
          </h2>
          <p className="mt-4 font-body text-base text-expedition/70">
            Type a prompt and watch the AI instantly architect a data workflow.
          </p>
        </div>

        {/* Playground Interface */}
        <div className="bg-arctic rounded-2xl border border-expedition/[0.08] shadow-sm overflow-hidden">
          
          {/* Input Area */}
          <div className="p-6 sm:p-8 border-b border-expedition/[0.08] bg-white/50">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="e.g., When a customer submits a form, extract intent and save to DB..."
                  className="w-full bg-white border border-expedition/[0.1] rounded-lg px-4 py-3 font-body text-sm text-noir placeholder:text-expedition/30 focus:outline-none focus:ring-2 focus:ring-forsythia focus:border-transparent transition-shadow"
                  onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                  disabled={status === 'generating' || status === 'optimizing'}
                />
              </div>
              <PremiumButton
                onClick={handleGenerate}
                isLoading={status === 'generating'}
                disabled={!inputText.trim()}
              >
                Generate
              </PremiumButton>
            </div>
            
            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <button 
                onClick={() => setInputText('When a customer submits a form')}
                className="font-body text-xs text-expedition/60 hover:text-noir transition-colors underline decoration-expedition/20 underline-offset-4"
              >
                Try example
              </button>
              
              <div className="ml-auto flex gap-2">
                <PremiumButton 
                  variant="outline" 
                  size="sm" 
                  onClick={handleOptimize}
                  isLoading={status === 'optimizing'}
                  disabled={status !== 'generated'}
                >
                  Optimize
                </PremiumButton>
                <PremiumButton 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowReasoning(!showReasoning)}
                  disabled={status !== 'generated'}
                >
                  {showReasoning ? 'Hide Logic' : 'Explain'}
                </PremiumButton>
                <PremiumButton 
                  variant="outline" 
                  size="sm" 
                  onClick={handleClear}
                  disabled={status === 'idle'}
                >
                  Clear
                </PremiumButton>
              </div>
            </div>
          </div>

          {/* Canvas Area */}
          <div className="relative h-[300px] bg-[url('/grid.svg')] bg-center flex items-center justify-center p-8 overflow-hidden">
            {status === 'idle' && (
              <p className="font-body text-sm text-expedition/40 text-center animate-pulse-soft">
                Waiting for prompt...
              </p>
            )}

            {/* Workflow Visualization */}
            {(status === 'generated' || status === 'optimizing' || visibleNodes.length > 0) && (
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 w-full max-w-3xl justify-center">
                {MOCK_WORKFLOW_NODES.map((node, index) => {
                  const isVisible = visibleNodes.includes(node.id);
                  return (
                    <div key={node.id} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
                      {/* Node Card */}
                      <div className={`
                        px-4 py-3 rounded-xl shadow-sm border border-expedition/[0.05] font-body text-xs font-medium whitespace-nowrap
                        transition-all duration-500 transform
                        ${isVisible ? `opacity-100 translate-y-0 ${node.color}` : 'opacity-0 translate-y-4 bg-white text-noir'}
                      `}>
                        {node.label}
                      </div>

                      {/* Connection Line */}
                      {index < MOCK_WORKFLOW_NODES.length - 1 && (
                        <div className={`
                          hidden sm:block w-8 h-0.5 bg-expedition/20 relative overflow-hidden transition-opacity duration-300
                          ${isVisible ? 'opacity-100' : 'opacity-0'}
                        `}>
                          <div className={`absolute inset-0 bg-forsythia transition-transform duration-500 ease-in-out ${visibleNodes.includes(MOCK_WORKFLOW_NODES[index + 1]?.id) ? 'translate-x-0' : '-translate-x-full'}`} />
                        </div>
                      )}
                      {/* Mobile Arrow */}
                      {index < MOCK_WORKFLOW_NODES.length - 1 && (
                        <div className={`
                          sm:hidden w-0.5 h-6 bg-expedition/20 transition-opacity duration-300
                          ${isVisible ? 'opacity-100' : 'opacity-0'}
                        `} />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Explainer Overlay */}
            <div className={`
              absolute top-4 right-4 w-64 bg-noir/95 backdrop-blur-md text-white p-5 rounded-xl border border-white/10 shadow-2xl
              transition-all duration-300 transform origin-top-right
              ${showReasoning ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}
            `}>
              <h4 className="font-heading text-xs font-bold text-forsythia mb-2 uppercase tracking-wider">AI Reasoning</h4>
              <p className="font-body text-xs text-white/70 leading-relaxed">
                Based on the input, I deployed an intent-classification model between ingestion and storage to ensure only highly-qualified form entries reach the database, reducing redundancy by 40%.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
