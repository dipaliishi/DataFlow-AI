'use client';

import { useState, useCallback } from 'react';
import PremiumButton from './PremiumButton';

const INTEGRATIONS_LIST = [
  { id: 'slack', name: 'Slack', description: 'Send workflow alerts to channels', color: 'bg-[#4A154B]', icon: 'S' },
  { id: 'gmail', name: 'Gmail', description: 'Trigger from incoming emails', color: 'bg-[#EA4335]', icon: 'M' },
  { id: 'sheets', name: 'Google Sheets', description: 'Two-way database sync', color: 'bg-[#34A853]', icon: 'G' },
  { id: 'crm', name: 'Salesforce CRM', description: 'Update lead records automatically', color: 'bg-[#00A1E0]', icon: 'SF' },
  { id: 'notion', name: 'Notion', description: 'Build automated knowledge bases', color: 'bg-black', icon: 'N' },
  { id: 'db', name: 'PostgreSQL', description: 'Direct secure data injection', color: 'bg-[#336791]', icon: 'DB' },
];

export default function Integrations() {
  const [connections, setConnections] = useState<Record<string, boolean>>({
    slack: true, // pre-connected for demo
  });
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const toggleConnection = useCallback((id: string) => {
    setLoading((prev) => ({ ...prev, [id]: true }));
    
    // Simulate network delay for connecting/disconnecting
    setTimeout(() => {
      setConnections((prev) => ({ ...prev, [id]: !prev[id] }));
      setLoading((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  }, []);

  const handleTestAll = useCallback(() => {
    // Set all to loading, then success if connected
    const activeIds = Object.keys(connections).filter(k => connections[k]);
    if (activeIds.length === 0) return;

    activeIds.forEach(id => {
      setLoading(prev => ({ ...prev, [id]: true }));
    });

    setTimeout(() => {
      activeIds.forEach(id => {
        setLoading(prev => ({ ...prev, [id]: false }));
      });
    }, 2000);
  }, [connections]);

  return (
    <section className="py-24 sm:py-32 bg-white relative" aria-labelledby="integrations-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 id="integrations-heading" className="font-heading text-3xl sm:text-4xl font-bold text-noir tracking-tight mb-4">
              Connect Your <span className="text-expedition">Stack</span>
            </h2>
            <p className="font-body text-base text-expedition/70 leading-relaxed">
              Integrate with 200+ tools instantly. Once connected, our AI agents can read, write, and execute actions across your entire infrastructure.
            </p>
          </div>
          
          <div>
            <PremiumButton 
              variant="outline" 
              onClick={handleTestAll}
              disabled={Object.values(connections).filter(Boolean).length === 0}
            >
              Test Active Connections
            </PremiumButton>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTEGRATIONS_LIST.map((integration) => {
            const isConnected = connections[integration.id];
            const isLoading = loading[integration.id];

            return (
              <div 
                key={integration.id} 
                className={`
                  relative bg-white rounded-2xl p-6 border transition-all duration-300
                  ${isConnected ? 'border-mint shadow-md' : 'border-expedition/[0.08] hover:border-expedition/20 shadow-sm'}
                `}
              >
                {/* Glowing connection indicator behind the card if connected */}
                {isConnected && (
                  <div className="absolute inset-0 bg-mint/5 rounded-2xl pointer-events-none" />
                )}

                <div className="relative flex items-start justify-between">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-heading font-bold text-lg ${integration.color}`}>
                    {integration.icon}
                  </div>
                  
                  {/* Status Badge */}
                  <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 ${isConnected ? 'bg-mint/30 text-expedition' : 'bg-expedition/5 text-expedition/40'}`}>
                    {isConnected ? 'Connected' : 'Disconnected'}
                  </div>
                </div>

                <div className="mt-5 mb-6 relative">
                  <h3 className="font-heading text-lg font-bold text-noir mb-1">{integration.name}</h3>
                  <p className="font-body text-sm text-expedition/60 h-10">{integration.description}</p>
                </div>

                {/* Connection Button */}
                <PremiumButton
                  variant={isConnected ? 'outline' : 'secondary'}
                  size="sm"
                  className="w-full"
                  isLoading={isLoading}
                  onClick={() => toggleConnection(integration.id)}
                >
                  {isConnected ? 'Disconnect' : 'Connect'}
                </PremiumButton>

                {/* Animated Connection Line to simulated Core Engine */}
                {isConnected && (
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[2px] h-6 bg-mint/50 hidden md:block overflow-hidden">
                    <div className={`w-full h-full bg-mint ${isLoading ? 'animate-pulse' : 'translate-y-full'}`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
