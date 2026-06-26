'use client';

import { useEffect, useRef, useState } from 'react';

// Brand colors for the particles
const COLORS = ['#FFC801', '#FF9932', '#114C5A', '#172B36'];
// Specific colors for packets
const PACKET_COLORS = ['#FFC801', '#FF9932'];

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  opacity: number;
  parallaxOffset: number; // 0 to 1
  isPacket: boolean;
  packetTarget?: Particle | null;
  packetProgress?: number;
}

export default function PremiumBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const listener = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    if (isReducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const initParticles = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      
      const particleCount = Math.floor((width * height) / 18000); // Responsive density
      particles = [];

      for (let i = 0; i < particleCount; i++) {
        const isPacket = Math.random() > 0.85;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          baseX: Math.random() * width,
          baseY: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          radius: isPacket ? Math.random() * 1.5 + 1 : Math.random() * 1.5 + 0.5,
          baseRadius: isPacket ? Math.random() * 1.5 + 1 : Math.random() * 1.5 + 0.5,
          color: isPacket ? PACKET_COLORS[Math.floor(Math.random() * PACKET_COLORS.length)] : COLORS[Math.floor(Math.random() * COLORS.length)],
          opacity: isPacket ? 0.8 : Math.random() * 0.4 + 0.1,
          parallaxOffset: Math.random(),
          isPacket,
          packetProgress: isPacket ? Math.random() : undefined
        });
      }
    };

    const handleResize = () => {
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    initParticles();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Scroll Offset calculation
      const scrollY = scrollRef.current;
      const maxParallax = 20;

      // Update positions
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!p.isPacket) {
          p.baseX += p.vx;
          p.baseY += p.vy;

          if (p.baseX < 0 || p.baseX > width) p.vx *= -1;
          if (p.baseY < 0 || p.baseY > height) p.vy *= -1;
          
          p.x = p.baseX;
          p.y = p.baseY - (scrollY * p.parallaxOffset * 0.05); // Suble parallax

          // Mouse interaction
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const pull = (150 - dist) / 150;
            p.radius = p.baseRadius + pull * 1.5;
          } else {
            p.radius = p.baseRadius;
          }
        }
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        if (particles[i].isPacket) continue;

        for (let j = i + 1; j < particles.length; j++) {
          if (particles[j].isPacket) continue;

          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connect if close
          if (dist < 120) {
            const mouseDist1 = Math.sqrt(Math.pow(mouseRef.current.x - p1.x, 2) + Math.pow(mouseRef.current.y - p1.y, 2));
            const mouseDist2 = Math.sqrt(Math.pow(mouseRef.current.x - p2.x, 2) + Math.pow(mouseRef.current.y - p2.y, 2));
            const isNearMouse = mouseDist1 < 150 || mouseDist2 < 150;

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            
            // Highlight connections near mouse
            const baseOpacity = 1 - (dist / 120);
            const opacity = isNearMouse ? Math.min(baseOpacity + 0.3, 0.8) : baseOpacity * 0.15;
            
            ctx.strokeStyle = `rgba(17, 76, 90, ${opacity})`;
            ctx.lineWidth = isNearMouse ? 1 : 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw packets traveling on connections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.isPacket) {
          // Find a target node
          if (!p.packetTarget || Math.random() < 0.005) {
            const targets = particles.filter(t => !t.isPacket);
            p.packetTarget = targets[Math.floor(Math.random() * targets.length)];
            p.packetProgress = 0;
            // Snap to another random node to start
            const startNode = targets[Math.floor(Math.random() * targets.length)];
            p.x = startNode.x;
            p.y = startNode.y;
            p.baseX = startNode.x;
            p.baseY = startNode.y;
          }

          if (p.packetTarget && p.packetProgress !== undefined) {
            p.packetProgress += 0.005; // speed
            
            if (p.packetProgress >= 1) {
              p.packetProgress = 0;
              p.baseX = p.packetTarget.x;
              p.baseY = p.packetTarget.y;
              // Pick new target
              const targets = particles.filter(t => !t.isPacket);
              p.packetTarget = targets[Math.floor(Math.random() * targets.length)];
            }

            // Interpolate position
            p.x = p.baseX + (p.packetTarget.x - p.baseX) * p.packetProgress;
            p.y = p.baseY + (p.packetTarget.y - p.baseY) * p.packetProgress;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        // Mouse interaction glow
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const isNearMouse = !p.isPacket && dist < 150;
        
        ctx.fillStyle = p.color;
        // Hack for hex to rgba
        ctx.globalAlpha = isNearMouse ? Math.min(p.opacity + 0.4, 1) : p.opacity;
        
        if (p.isPacket) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
        } else if (isNearMouse) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isReducedMotion]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[-1] bg-arctic overflow-hidden"
      aria-hidden="true"
    >
      {/* Layer 1: Soft Gradients */}
      <div className="absolute inset-0 opacity-[0.4]">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-mint/50 mix-blend-multiply blur-[100px] animate-[float_15s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#114C5A]/5 mix-blend-multiply blur-[120px] animate-[float_20s_ease-in-out_infinite_reverse]" />
        <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-[#FFC801]/3 mix-blend-multiply blur-[80px] animate-[float_18s_ease-in-out_infinite]" />
      </div>

      {/* Layer 2: Subtle Grid */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #114C5A 1px, transparent 1px),
            linear-gradient(to bottom, #114C5A 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
        }}
      />

      {/* Interactive Canvas Layers */}
      {!isReducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-60"
        />
      )}
    </div>
  );
}
