'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

const MESSAGES = [
  { id: '1', type: 'ai', text: 'Hi! I am the DataFlow AI Assistant. How can I help you architect your automation today?' }
];

const OPTIONS = [
  { id: 'demo', label: 'Show Demo' },
  { id: 'workflow', label: 'Generate Workflow' },
  { id: 'pricing', label: 'Pricing Help' },
  { id: 'sales', label: 'Contact Sales' },
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleOptionClick = useCallback((option: typeof OPTIONS[0]) => {
    // Add user message
    setMessages(prev => [...prev, { id: Date.now().toString(), type: 'user', text: option.label }]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let response = '';
      if (option.id === 'demo') response = 'I recommend checking out the Automation Studio above to see a live demo of how we handle data ingestion and routing!';
      else if (option.id === 'workflow') response = 'Scroll up to the AI Playground. You can type a prompt and I will instantly generate a workflow structure for you.';
      else if (option.id === 'pricing') response = 'Our starter plan is perfect for small teams, but if you need SLA guarantees and dedicated support, our Enterprise plan is the way to go. Click "Recommend Best Plan" in the pricing section!';
      else response = 'I will connect you with a sales engineer shortly. Please leave your email address.';

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), type: 'ai', text: response }]);
      setIsTyping(false);
    }, 1500);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Expanded Chat Window */}
      <div 
        className={`
          mb-4 w-80 sm:w-96 bg-white border border-expedition/[0.1] shadow-2xl rounded-2xl overflow-hidden
          transition-all duration-300 origin-bottom-right
          ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-4 pointer-events-none'}
        `}
      >
        {/* Header */}
        <div className="bg-noir p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forsythia opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-forsythia"></span>
            </span>
            <span className="font-heading text-sm font-bold text-white">DataFlow Assistant</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Chat Area */}
        <div ref={scrollRef} className="h-80 overflow-y-auto p-4 bg-arctic/30 flex flex-col gap-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`
                max-w-[85%] rounded-2xl px-4 py-3 font-body text-sm shadow-sm
                ${msg.type === 'user' ? 'bg-mint text-expedition rounded-br-none' : 'bg-white border border-expedition/[0.05] text-noir rounded-bl-none'}
              `}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-expedition/[0.05] rounded-2xl rounded-bl-none px-4 py-3 flex gap-1">
                <span className="w-2 h-2 rounded-full bg-expedition/30 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-expedition/30 animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-2 h-2 rounded-full bg-expedition/30 animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
        </div>

        {/* Options Area */}
        <div className="p-4 bg-white border-t border-expedition/[0.05] flex flex-wrap gap-2">
          {OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleOptionClick(opt)}
              disabled={isTyping}
              className="px-3 py-1.5 bg-mint/20 hover:bg-mint/40 border border-mint rounded-full font-body text-xs text-expedition transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-noir rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-forsythia relative group"
        aria-label="Open AI Assistant"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-forsythia rounded-full opacity-20 blur-md group-hover:opacity-40 transition-opacity" />
        
        {isOpen ? (
          <svg className="w-6 h-6 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        ) : (
          <svg className="w-6 h-6 text-white relative z-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 8L21 9L16 14L18 20L12 17L6 20L8 14L3 9L9 8L12 2Z" fill="currentColor" />
          </svg>
        )}
      </button>

    </div>
  );
}
