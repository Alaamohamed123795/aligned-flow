import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  pulsePhase: number;
}

interface InteractiveParticleNetworkProps {
  className?: string;
  particleCount?: number;
  interactiveMode?: 'attract' | 'repulse' | 'connect';
  speedMultiplier?: number;
  theme?: 'teal-orange' | 'neon' | 'cyber';
  height?: string;
  showControls?: boolean;
}

export const InteractiveParticleNetwork: React.FC<InteractiveParticleNetworkProps> = ({
  className = '',
  particleCount = 50,
  interactiveMode = 'connect',
  speedMultiplier = 1,
  theme = 'teal-orange',
  height = '350px',
  showControls = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentMode, setCurrentMode] = useState(interactiveMode);
  const [speed, setSpeed] = useState(speedMultiplier);
  const [isHovered, setIsHovered] = useState(false);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const ripplesRef = useRef<{ x: number; y: number; radius: number; maxRadius: number; alpha: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let heightPx = 0;

    const updateSize = () => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      heightPx = rect.height;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = heightPx * dpr;
      ctx.scale(dpr, dpr);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    // Color palettes
    const getColors = () => {
      switch (theme) {
        case 'neon':
          return ['#FF7F50', '#00F2FE', '#4FACFE', '#FF007F', '#0A6B7C'];
        case 'cyber':
          return ['#FF7F50', '#00FFCC', '#9945FF', '#14F195', '#0A6B7C'];
        case 'teal-orange':
        default:
          return ['#FF7F50', '#e05c28', '#0A6B7C', '#074f5c', '#E2F1F3', '#FFD1BF'];
      }
    };

    const colors = getColors();

    // Spawn initial particles
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const radius = Math.random() * 2.5 + 1.5;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * heightPx,
        vx: (Math.random() - 0.5) * 0.8 * speed,
        vy: (Math.random() - 0.5) * 0.8 * speed,
        radius,
        baseRadius: radius,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, heightPx);

      // Render Ripples from user clicks
      ripplesRef.current = ripplesRef.current.filter((r) => r.alpha > 0.01);
      ripplesRef.current.forEach((r) => {
        r.radius += 3.5;
        r.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 127, 80, ${r.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Update & Draw Particles
      particles.forEach((p, index) => {
        // Pulse base size gently
        p.pulsePhase += 0.03;
        const currentRadius = p.baseRadius + Math.sin(p.pulsePhase) * 0.5;

        // Position update
        p.x += p.vx * speed;
        p.y += p.vy * speed;

        // Bounce off canvas walls
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > heightPx) p.vy *= -1;

        // Mouse interaction logic
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        if (mouseRef.current.active && mx > 0 && my > 0) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;

          if (dist < maxDist) {
            const force = (maxDist - dist) / maxDist;
            if (currentMode === 'repulse') {
              p.x -= (dx / dist) * force * 5;
              p.y -= (dy / dist) * force * 5;
            } else if (currentMode === 'attract') {
              p.x += (dx / dist) * force * 3;
              p.y += (dy / dist) * force * 3;
            }

            // Draw line to cursor if close
            if (currentMode === 'connect') {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(mx, my);
              ctx.strokeStyle = `rgba(255, 127, 80, ${force * 0.7})`;
              ctx.lineWidth = 1.5;
              ctx.stroke();
            }
          }
        }

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, currentRadius), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Connect with nearby particles
        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxConnectDist = 110;

          if (dist < maxConnectDist) {
            const alpha = (1 - dist / maxConnectDist) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(10, 107, 124, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [particleCount, speed, currentMode, theme]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ripplesRef.current.push({
      x,
      y,
      radius: 5,
      maxRadius: 100,
      alpha: 0.9,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`relative w-full rounded-2xl bg-[#074f5c]/95 border border-[#0A6B7C]/40 overflow-hidden shadow-2xl cursor-crosshair ${className}`}
      style={{ height }}
    >
      {/* Background glow effects */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-[#0A6B7C]/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-[#FF7F50]/20 rounded-full blur-2xl pointer-events-none" />

      {/* HTML5 Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Interactive Overlay Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1a1a1a]/80 backdrop-blur border border-white/10 text-white text-xs font-mono shadow-md pointer-events-none">
        <span className={`w-2 h-2 rounded-full ${isHovered ? 'bg-[#FF7F50] animate-ping' : 'bg-[#0A6B7C]'}`} />
        <span className="font-bold">KINETIC MESH CONSTALLATION</span>
        <span className="text-[#FF7F50] font-extrabold hidden sm:inline">| MOVE / CLICK CANVAS</span>
      </div>

      {/* Control Buttons Dock */}
      {showControls && (
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-[#1a1a1a]/85 backdrop-blur p-1.5 rounded-xl border border-white/15 shadow-xl">
          <span className="text-[10px] font-mono text-gray-400 pl-2 uppercase hidden sm:inline font-bold">Physics Mode:</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentMode('connect');
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
              currentMode === 'connect'
                ? 'bg-[#FF7F50] text-white shadow'
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Connect
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentMode('attract');
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
              currentMode === 'attract'
                ? 'bg-[#0A6B7C] text-white shadow'
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Magnet
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentMode('repulse');
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
              currentMode === 'repulse'
                ? 'bg-[#e05c28] text-white shadow'
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Repel
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSpeed(speed === 1 ? 2 : speed === 2 ? 0.5 : 1);
            }}
            className="ml-1 px-2 py-1 rounded-lg bg-white/10 text-xs font-mono font-extrabold text-[#FF7F50] hover:bg-white/20 transition-all"
            title="Toggle Speed"
          >
            {speed}x Speed
          </button>
        </div>
      )}
    </div>
  );
};
