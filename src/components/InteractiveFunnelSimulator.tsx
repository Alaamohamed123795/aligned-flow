import React, { useEffect, useRef, useState } from 'react';

interface FunnelParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  converted: boolean;
  bounced: boolean;
  alpha: number;
}

export const InteractiveFunnelSimulator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<'unoptimized' | 'optimized'>('optimized');
  const [trafficCount, setTrafficCount] = useState(0);
  const [convertedCount, setConvertedCount] = useState(0);
  const [bouncedCount, setBouncedCount] = useState(0);

  const particlesRef = useRef<FunnelParticle[]>([]);
  const statsRef = useRef({ total: 0, converted: 0, bounced: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let spawnTimer = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Funnel Architecture SVG Paths
      const topWidth = width * 0.8;
      const bottomWidth = width * 0.3;
      const startX = (width - topWidth) / 2;
      const endX = startX + topWidth;
      const bStartX = (width - bottomWidth) / 2;
      const bEndX = bStartX + bottomWidth;

      // Draw Funnel Outer Outline
      ctx.beginPath();
      ctx.moveTo(startX, 40);
      ctx.lineTo(bStartX, height - 60);
      ctx.lineTo(bEndX, height - 60);
      ctx.lineTo(endX, 40);
      ctx.closePath();

      ctx.fillStyle = mode === 'optimized' ? 'rgba(10, 107, 124, 0.08)' : 'rgba(230, 92, 40, 0.08)';
      ctx.fill();
      ctx.strokeStyle = mode === 'optimized' ? 'rgba(10, 107, 124, 0.3)' : 'rgba(230, 92, 40, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Spawn new traffic particle at top
      spawnTimer++;
      if (spawnTimer % 3 === 0) {
        const px = startX + Math.random() * topWidth;
        particlesRef.current.push({
          x: px,
          y: 20,
          vx: (Math.random() - 0.5) * 0.5,
          vy: Math.random() * 1.5 + 1.2,
          radius: Math.random() * 2.5 + 2,
          color: '#E2F1F3',
          converted: false,
          bounced: false,
          alpha: 1,
        });
        statsRef.current.total++;
      }

      // Funnel obstacles (Unoptimized mode)
      const obstacles = [
        { x: width * 0.35, y: height * 0.3, w: 90, h: 18, label: '3-Sec Delay' },
        { x: width * 0.55, y: height * 0.45, w: 100, h: 18, label: 'Cluttered UI' },
        { x: width * 0.4, y: height * 0.6, w: 90, h: 18, label: 'No CTA Proof' },
      ];

      // Draw Obstacles if Unoptimized
      if (mode === 'unoptimized') {
        obstacles.forEach((obs) => {
          ctx.fillStyle = '#e05c28';
          ctx.beginPath();
          ctx.roundRect(obs.x - obs.w / 2, obs.y - obs.h / 2, obs.w, obs.h, 6);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 9px DM Mono, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(obs.label, obs.x, obs.y);
        });
      } else {
        // Persuasion Guides (Optimized mode)
        const guides = [
          { y: height * 0.3, label: '⚡ Instant <1.8s Load' },
          { y: height * 0.5, label: '🎯 Engineered Value Proposition' },
          { y: height * 0.7, label: '🔥 Frictionless 1-Click Consultation' },
        ];

        guides.forEach((g) => {
          ctx.beginPath();
          ctx.setLineDash([4, 4]);
          ctx.moveTo(width * 0.2, g.y);
          ctx.lineTo(width * 0.8, g.y);
          ctx.strokeStyle = 'rgba(255, 127, 80, 0.4)';
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = '#FF7F50';
          ctx.font = 'bold 10px DM Mono, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(g.label, width / 2, g.y - 8);
        });
      }

      // Update & Draw Funnel Particles
      particlesRef.current = particlesRef.current.filter((p) => p.alpha > 0.05);

      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Optimized mode funnel gravity towards center bottom
        if (mode === 'optimized') {
          const targetX = width / 2;
          p.vx += (targetX - p.x) * 0.002;
          p.color = '#FF7F50';
        }

        // Unoptimized obstacle collision
        if (mode === 'unoptimized') {
          obstacles.forEach((obs) => {
            if (
              p.x > obs.x - obs.w / 2 &&
              p.x < obs.x + obs.w / 2 &&
              p.y > obs.y - obs.h / 2 &&
              p.y < obs.y + obs.h / 2
            ) {
              p.bounced = true;
              p.vx = (Math.random() - 0.5) * 4;
              p.vy = -Math.random() * 2 - 1;
            }
          });
        }

        // Handle Bounced particles
        if (p.bounced) {
          p.alpha *= 0.95;
          p.color = '#e05c28';
          if (p.alpha <= 0.06 && !p.converted) {
            statsRef.current.bounced++;
            p.converted = true; // prevent multi-count
          }
        }

        // Reached bottom - Converted!
        if (p.y >= height - 60 && !p.bounced && !p.converted) {
          p.converted = true;
          statsRef.current.converted++;
          p.alpha = 0;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.bounced ? `rgba(224, 92, 40, ${p.alpha})` : `rgba(255, 127, 80, ${p.alpha})`;
        ctx.fill();
      });

      // Bottom Lead Bucket
      ctx.fillStyle = mode === 'optimized' ? '#0A6B7C' : '#1a1a1a';
      ctx.beginPath();
      ctx.roundRect(bStartX - 10, height - 55, bottomWidth + 20, 35, 10);
      ctx.fill();
      ctx.strokeStyle = '#FF7F50';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px DM Mono, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        mode === 'optimized' ? '🚀 SCHEDULED CALLS (HIGH LIFT)' : '⚠️ LOST TRAFFIC BOTTLENECK',
        width / 2,
        height - 33
      );

      // Sync React States periodically
      if (spawnTimer % 15 === 0) {
        setTrafficCount(statsRef.current.total);
        setConvertedCount(statsRef.current.converted);
        setBouncedCount(statsRef.current.bounced);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, [mode]);

  const conversionRate =
    trafficCount > 0 ? ((convertedCount / trafficCount) * 100).toFixed(1) : '0.0';

  const resetStats = () => {
    statsRef.current = { total: 0, converted: 0, bounced: 0 };
    particlesRef.current = [];
    setTrafficCount(0);
    setConvertedCount(0);
    setBouncedCount(0);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] max-w-lg mx-auto rounded-2xl bg-[#074f5c] border border-[#0A6B7C]/40 p-4 text-white shadow-2xl overflow-hidden flex flex-col justify-between"
    >
      {/* Top Header Controls */}
      <div className="flex items-center justify-between z-10 pb-2 border-b border-white/10">
        <div>
          <span className="text-xs font-mono font-bold text-[#FF7F50] uppercase tracking-wider block">
            PERSUASION SIMULATOR
          </span>
          <span className="text-[11px] text-gray-300">
            {mode === 'optimized' ? 'Optimized Funnel Engine' : 'Unoptimized Brochure Site'}
          </span>
        </div>

        {/* Toggle Mode Button */}
        <div className="flex items-center gap-1.5 bg-[#1a1a1a]/80 p-1 rounded-xl border border-white/15">
          <button
            onClick={() => {
              setMode('unoptimized');
              resetStats();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
              mode === 'unoptimized' ? 'bg-[#e05c28] text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            Unoptimized
          </button>
          <button
            onClick={() => {
              setMode('optimized');
              resetStats();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
              mode === 'optimized' ? 'bg-[#FF7F50] text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            Optimized
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative flex-1 w-full my-2">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      </div>

      {/* Real-time Metrics Footer */}
      <div className="pt-2 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-xs font-mono z-10 bg-[#074f5c]/80 backdrop-blur rounded-lg p-2">
        <div>
          <div className="text-[10px] text-gray-300 uppercase">Total Visitors</div>
          <div className="font-extrabold text-white text-sm">{trafficCount}</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-300 uppercase">Sales Calls</div>
          <div className="font-extrabold text-[#FF7F50] text-sm">{convertedCount}</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-300 uppercase">Conversion %</div>
          <div
            className={`font-extrabold text-sm ${
              mode === 'optimized' ? 'text-emerald-400' : 'text-[#e05c28]'
            }`}
          >
            {conversionRate}%
          </div>
        </div>
      </div>
    </div>
  );
};
