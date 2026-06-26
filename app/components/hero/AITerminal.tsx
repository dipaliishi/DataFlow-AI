'use client';

import { useState, useEffect } from 'react';

type LogType = 'command' | 'output' | 'success';

interface SequenceItem {
  text: string;
  type: LogType;
  delayBeforeNext: number;
}

const SEQUENCE: SequenceItem[] = [
  { text: '> dataflow init --cluster=alpha', type: 'command', delayBeforeNext: 800 },
  { text: 'Initializing neural engine...', type: 'output', delayBeforeNext: 400 },
  { text: 'Connected to alpha cluster [OK]', type: 'success', delayBeforeNext: 1200 },
  { text: '> deploy pipeline --target=sales_data', type: 'command', delayBeforeNext: 1000 },
  { text: 'Compiling data streams...', type: 'output', delayBeforeNext: 500 },
  { text: 'Applying transformation rules...', type: 'output', delayBeforeNext: 500 },
  { text: 'Pipeline deployed successfully.', type: 'success', delayBeforeNext: 1500 },
  { text: '> analyze streams --realtime', type: 'command', delayBeforeNext: 1000 },
  { text: 'Detecting anomalies...', type: 'output', delayBeforeNext: 500 },
  { text: 'Optimizing throughput... +47%', type: 'success', delayBeforeNext: 600 },
  { text: 'Monitoring active.', type: 'success', delayBeforeNext: 3000 },
];

export default function AITerminal() {
  const [lines, setLines] = useState<{ text: string; type: LogType }[]>([]);
  const [currentTyping, setCurrentTyping] = useState('');
  const [sequenceIndex, setSequenceIndex] = useState(0);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (sequenceIndex >= SEQUENCE.length) {
      // Loop sequence after a delay
      timeoutId = setTimeout(() => {
        setLines([]);
        setCurrentTyping('');
        setSequenceIndex(0);
      }, 2000);
      return () => clearTimeout(timeoutId);
    }

    const currentItem = SEQUENCE[sequenceIndex];

    if (currentItem.type === 'command') {
      // Typewriter effect for commands
      if (currentTyping.length < currentItem.text.length) {
        timeoutId = setTimeout(() => {
          setCurrentTyping(currentItem.text.slice(0, currentTyping.length + 1));
        }, 40); // typing speed
      } else {
        // Finished typing
        timeoutId = setTimeout(() => {
          setLines((prev) => [...prev, { text: currentItem.text, type: currentItem.type }]);
          setCurrentTyping('');
          setSequenceIndex((prev) => prev + 1);
        }, currentItem.delayBeforeNext);
      }
    } else {
      // Instant pop-in for outputs
      setLines((prev) => [...prev, { text: currentItem.text, type: currentItem.type }]);
      timeoutId = setTimeout(() => {
        setSequenceIndex((prev) => prev + 1);
      }, currentItem.delayBeforeNext);
    }

    return () => clearTimeout(timeoutId);
  }, [sequenceIndex, currentTyping]);

  return (
    <div className="w-full max-w-lg rounded-xl overflow-hidden border border-expedition/[0.15] shadow-2xl bg-[#0D151C] backdrop-blur-md flex flex-col font-mono text-sm">
      {/* Mac-style Window Header */}
      <div className="flex items-center px-4 py-3 bg-[#111A22] border-b border-expedition/[0.08]">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
        </div>
        <div className="ml-auto font-body text-[10px] text-white/40 uppercase tracking-widest">
          dataflow-ai ~ bash
        </div>
      </div>

      {/* Terminal Content */}
      <div className="p-6 text-left h-[260px] overflow-hidden flex flex-col justify-end">
        <div className="flex flex-col gap-1.5">
          {lines.map((line, i) => (
            <div
              key={i}
              className={`
                ${line.type === 'command' ? 'text-white' : ''}
                ${line.type === 'output' ? 'text-white/50' : ''}
                ${line.type === 'success' ? 'text-mint' : ''}
              `}
            >
              {line.text}
            </div>
          ))}

          {/* Active Typing Line */}
          {sequenceIndex < SEQUENCE.length && SEQUENCE[sequenceIndex].type === 'command' && (
            <div className="text-white flex items-center">
              <span>{currentTyping}</span>
              <span className="w-2 h-4 bg-forsythia ml-1 animate-blink" />
            </div>
          )}

          {/* Idle blinking cursor when waiting for next sequence or loop */}
          {(sequenceIndex >= SEQUENCE.length || SEQUENCE[sequenceIndex].type !== 'command') && (
            <div className="text-white flex items-center h-5 mt-1">
              <span className="w-2 h-4 bg-forsythia animate-blink" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
