import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  iconOnly = false,
  variant = 'light',
  size = 'md',
}) => {
  const isDarkBg = variant === 'dark';

  // Size mapping
  const sizeClasses = {
    sm: 'w-8 h-8 p-1.5',
    md: 'w-10 h-10 p-2',
    lg: 'w-12 h-12 p-2.5',
  };

  const textSizeClasses = {
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-xl sm:text-2xl',
  };

  return (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* Exact Brand Logo Mark (From Uploaded Reference) */}
      <div
        className={`relative ${sizeClasses[size]} rounded-xl bg-white border border-gray-200/80 flex items-center justify-center shadow-md shadow-black/5 group-hover:shadow-orange-500/10 group-hover:scale-105 transition-all duration-300 shrink-0 overflow-hidden`}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Top-Right Hook (Light Off-White / Greige for contrast on white bg) */}
          <path
            d="M 34 8 
               L 68 8 
               C 76 8 82 14 82 22 
               L 82 50 
               C 82 55 77 59 72 59 
               C 67 59 63 55 63 50 
               L 63 25 
               C 63 20 59 17 54 17 
               L 34 17 
               C 29 17 25 13 25 10.5 
               C 25 8 29 8 34 8 Z"
            fill="#E5E2D9"
          />

          {/* Primary Stylized Orange 'F' Mark */}
          <path
            d="M 30 12 
               C 30 12 36 17 42 22 
               L 42 38 
               L 61 38 
               C 59 41 59 44 62 47 
               L 42 47 
               L 42 72 
               L 30 94 
               Z"
            fill="#FF7F50"
          />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col">
          <div
            className={`flex items-center gap-1.5 font-heading font-extrabold ${textSizeClasses[size]} tracking-tight leading-none`}
          >
            <span className={isDarkBg ? 'text-white' : 'text-[#1a1a1a]'}>
              Aligned Flow
            </span>
            <span className="text-[#FF7347]">247</span>
          </div>
          <span
            className={`text-[10px] uppercase tracking-wider font-bold mt-1 ${
              isDarkBg ? 'text-gray-400' : 'text-[#666666]'
            }`}
          >
            Persuasion & CRO Architecture
          </span>
        </div>
      )}
    </div>
  );
};
