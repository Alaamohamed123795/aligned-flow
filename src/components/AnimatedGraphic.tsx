import React from 'react';

export type GraphicType =
  | 'flatline-graph'
  | 'play-pulse'
  | 'proof-check'
  | 'badge-leads'
  | 'badge-speed'
  | 'badge-bounce'
  | 'badge-mobile'
  | 'step-1'
  | 'step-2'
  | 'step-3'
  | 'step-4'
  | 'step-5'
  | 'step-6'
  | 'step-7'
  | 'step-8'
  | 'step-9';

interface AnimatedGraphicProps {
  type: GraphicType;
  className?: string;
  size?: number;
}

export const AnimatedGraphic: React.FC<AnimatedGraphicProps> = ({
  type,
  className = '',
  size = 24,
}) => {
  switch (type) {
    case 'flatline-graph':
      return (
        <div className={`relative w-full aspect-[16/9] max-w-md mx-auto rounded-[2rem] bg-[#092c38] p-6 border border-[#0F5E72]/50 text-white shadow-[0_28px_80px_-45px_rgba(0,0,0,0.8)] overflow-hidden ${className}`}>
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF7F50] shadow-[0_0_0_6px_rgba(255,127,80,0.15)]" />
              <span className="text-xs font-mono font-bold text-gray-300 uppercase tracking-[0.35em]">
                Analytics Reality Check
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#FF7F50] bg-[#FF7F50]/15 px-2.5 py-1 rounded-full border border-[#FF7F50]/20 font-semibold">
              Conversion Bottleneck
            </span>
          </div>

          <div className="relative h-36 sm:h-44">
            <div className="absolute inset-0 grid grid-rows-4 border-b border-dashed border-white/10 pointer-events-none">
              <div />
              <div />
              <div />
              <div />
            </div>

            <svg viewBox="0 0 320 180" className="w-full h-full relative">
              <defs>
                <linearGradient id="trafficFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0AC5D0" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0AC5D0" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="leadsStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FF9B6C" />
                  <stop offset="100%" stopColor="#FF7F50" />
                </linearGradient>
              </defs>

              <path
                d="M24 150 C72 132 120 110 168 86 C216 64 252 52 296 28"
                fill="none"
                stroke="#0AC5D0"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M24 150 C72 132 120 110 168 86 C216 64 252 52 296 28 L296 150 Z"
                fill="url(#trafficFill)"
                opacity="0.65"
              />

              <path
                d="M24 132 H296"
                fill="none"
                stroke="url(#leadsStroke)"
                strokeWidth="3.5"
                strokeDasharray="8 6"
                strokeLinecap="round"
              />
              <circle cx="296" cy="132" r="5" fill="#FF7F50" />

              <text x="35" y="26" fill="#D8EEF2" fontSize="10" fontWeight="700" letterSpacing="0.12em" textAnchor="start">
                Ad traffic is scaling fast
              </text>
              <text x="35" y="38" fill="#A1D7DF" fontSize="9" fontWeight="500" textAnchor="start">
                But lead flow is stuck at the same level.
              </text>

              <rect x="200" y="120" width="100" height="28" rx="14" fill="#081F27" opacity="0.9" />
              <text x="250" y="139" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
                0.7% conversion
              </text>
            </svg>

            <div className="absolute left-5 top-12 rounded-full bg-white/5 px-3 py-1 text-[11px] text-[#A5F1FF] uppercase tracking-[0.22em] border border-white/10">
              Market signal
            </div>
          </div>

          <div className="mt-6 grid gap-3 text-sm text-gray-300">
            <div className="flex items-center justify-between rounded-3xl bg-white/5 border border-white/10 px-4 py-3">
              <span>Current spend</span>
              <span className="font-semibold text-white">$12.4K/mo</span>
            </div>
            <div className="flex items-center justify-between rounded-3xl bg-white/5 border border-white/10 px-4 py-3">
              <span>Conversion waste</span>
              <span className="font-semibold text-[#FF7F50]">98.4%</span>
            </div>
          </div>
        </div>
      );

    case 'play-pulse':
      return (
        <div className={`relative inline-flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 rounded-full bg-[#FF7F50] animate-ping opacity-30" />
          <div className="relative w-14 h-14 rounded-full bg-[#FF7F50] hover:bg-[#e05c28] text-white flex items-center justify-center shadow-lg transition-transform transform hover:scale-110">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 ml-0.5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      );

    case 'proof-check':
      return (
        <div className={`w-8 h-8 rounded-full bg-[#FF7F50]/20 border border-[#FF7F50] text-[#FF7F50] flex items-center justify-center shrink-0 ${className}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      );

    case 'badge-leads':
      return (
        <div className="p-2 rounded-lg bg-[#fff0eb] text-[#e05c28] shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
        </div>
      );

    case 'badge-speed':
      return (
        <div className="p-2 rounded-lg bg-[#e6f4f7] text-[#0A6B7C] shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
      );

    case 'badge-bounce':
      return (
        <div className="p-2 rounded-lg bg-[#e6f4f7] text-[#0A6B7C] shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
      );

    case 'badge-mobile':
      return (
        <div className="p-2 rounded-lg bg-[#fff0eb] text-[#e05c28] shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
          </svg>
        </div>
      );

    // Discovery & Solution Steps 1 to 9
    case 'step-1':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#e6f4f7] text-[#0A6B7C] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </div>
      );

    case 'step-2':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#fff0eb] text-[#e05c28] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
      );

    case 'step-3':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#e6f4f7] text-[#0A6B7C] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>
      );

    case 'step-4':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#fff0eb] text-[#e05c28] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
            <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v6" />
            <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
            <path d="M18 8a2 2 0 0 1 2 2v4a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.83l1.8 1.8" />
          </svg>
        </div>
      );

    case 'step-5':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#e6f4f7] text-[#0A6B7C] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
            <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
            <line x1="6" y1="6" x2="6.01" y2="6" />
            <line x1="6" y1="18" x2="6.01" y2="18" />
          </svg>
        </div>
      );

    case 'step-6':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#fff0eb] text-[#e05c28] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        </div>
      );

    case 'step-7':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#e6f4f7] text-[#0A6B7C] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </div>
      );

    case 'step-8':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#fff0eb] text-[#e05c28] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        </div>
      );

    case 'step-9':
      return (
        <div className="w-10 h-10 rounded-xl bg-[#e6f4f7] text-[#0A6B7C] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M18 20V10" />
            <path d="M12 20V4" />
            <path d="M6 20v-6" />
          </svg>
        </div>
      );

    default:
      return null;
  }
};
