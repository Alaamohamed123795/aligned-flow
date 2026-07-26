import React from 'react';

export const LottieTagIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => {
  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {/* Background Pulse Aura */}
      <span className="absolute inset-0 rounded-full bg-[#FF7F50]/20 animate-ping" style={{ animationDuration: '2.5s' }} />
      
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 overflow-visible"
      >
        <defs>
          <linearGradient id="lottieGrad1" x1="0" y1="40" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0A6B7C" />
            <stop offset="1" stopColor="#FF7F50" />
          </linearGradient>
          <linearGradient id="lottieGrad2" x1="0" y1="40" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF7F50" />
            <stop offset="1" stopColor="#e05c28" />
          </linearGradient>
          <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Animated Target Ring */}
        <circle
          cx="20"
          cy="20"
          r="17"
          stroke="#0A6B7C"
          strokeWidth="2"
          strokeDasharray="4 3"
          className="origin-center animate-spin-slow"
          style={{ opacity: 0.7 }}
        />

        {/* Bar 1 (Left - Rising) */}
        <rect
          x="10"
          y="22"
          width="4"
          height="10"
          rx="2"
          fill="#0A6B7C"
        >
          <animate
            attributeName="height"
            values="8;14;8"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="y"
            values="24;18;24"
            dur="2s"
            repeatCount="indefinite"
          />
        </rect>

        {/* Bar 2 (Center - Rising higher) */}
        <rect
          x="18"
          y="16"
          width="4"
          height="16"
          rx="2"
          fill="url(#lottieGrad1)"
        >
          <animate
            attributeName="height"
            values="12;20;12"
            dur="2.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="y"
            values="20;12;20"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </rect>

        {/* Bar 3 (Right - Peak Growth) */}
        <rect
          x="26"
          y="10"
          width="4"
          height="22"
          rx="2"
          fill="url(#lottieGrad2)"
          filter="url(#glowFilter)"
        >
          <animate
            attributeName="height"
            values="16;24;16"
            dur="1.8s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="y"
            values="16;8;16"
            dur="1.8s"
            repeatCount="indefinite"
          />
        </rect>

        {/* Trend Arrow Line */}
        <path
          d="M8 26 L17 18 L24 21 L32 10"
          stroke="#FF7F50"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="40;0;40"
            dur="3s"
            repeatCount="indefinite"
          />
        </path>

        {/* Floating Sparkle Star top right */}
        <g className="origin-center" style={{ transformOrigin: '32px 10px' }}>
          <path
            d="M32 6 L33.5 8.5 L36 10 L33.5 11.5 L32 14 L30.5 11.5 L28 10 L30.5 8.5 Z"
            fill="#FF7F50"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 32 10"
              to="360 32 10"
              dur="4s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.4;1;0.4"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>
        </g>
      </svg>
    </div>
  );
};

export default LottieTagIcon;
