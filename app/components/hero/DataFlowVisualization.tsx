import { memo } from 'react';

const DataFlowVisualization = memo(function DataFlowVisualization() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] opacity-40"
        viewBox="0 0 800 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Static background paths */}
        <path
          d="M 100 300 C 300 300, 400 100, 600 150"
          stroke="#114C5A"
          strokeWidth="2"
          strokeOpacity="0.2"
          fill="none"
        />
        <path
          d="M 150 450 C 350 450, 450 300, 700 350"
          stroke="#114C5A"
          strokeWidth="2"
          strokeOpacity="0.2"
          fill="none"
        />
        <path
          d="M 50 150 C 250 150, 350 400, 650 500"
          stroke="#114C5A"
          strokeWidth="2"
          strokeOpacity="0.2"
          fill="none"
        />

        {/* Animated glowing data packets travelling along paths */}
        <path
          className="animate-flow-dash-1"
          d="M 100 300 C 300 300, 400 100, 600 150"
          stroke="#FFC801"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          style={{ strokeDasharray: '40 600', strokeDashoffset: 640 }}
        />
        <path
          className="animate-flow-dash-2"
          d="M 150 450 C 350 450, 450 300, 700 350"
          stroke="#D9E8E2"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          style={{ strokeDasharray: '30 700', strokeDashoffset: 730 }}
        />
        <path
          className="animate-flow-dash-3"
          d="M 50 150 C 250 150, 350 400, 650 500"
          stroke="#FF9932"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          style={{ strokeDasharray: '50 800', strokeDashoffset: 850 }}
        />

        {/* Nodes (Junctions) */}
        <circle cx="100" cy="300" r="4" fill="#114C5A" />
        <circle cx="400" cy="100" r="6" fill="#114C5A" />
        <circle cx="600" cy="150" r="4" fill="#114C5A" />

        <circle cx="150" cy="450" r="4" fill="#114C5A" />
        <circle cx="450" cy="300" r="6" fill="#114C5A" />
        <circle cx="700" cy="350" r="4" fill="#114C5A" />

        <circle cx="50" cy="150" r="4" fill="#114C5A" />
        <circle cx="350" cy="400" r="6" fill="#114C5A" />
        <circle cx="650" cy="500" r="4" fill="#114C5A" />

        {/* Glowing Pulses on Main Nodes */}
        <circle cx="400" cy="100" r="12" fill="#FFC801" className="opacity-20 animate-pulse-soft" />
        <circle cx="450" cy="300" r="12" fill="#D9E8E2" className="opacity-20 animate-pulse-soft stagger-2" />
        <circle cx="350" cy="400" r="12" fill="#FF9932" className="opacity-20 animate-pulse-soft stagger-4" />
      </svg>
    </div>
  );
});

export default DataFlowVisualization;
