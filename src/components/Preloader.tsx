import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if loaded in session to avoid repeating on page refreshes if user already seen
    const hasSeenLoader = sessionStorage.getItem('af247_loader_seen');
    if (hasSeenLoader) {
      setIsVisible(false);
      if (onComplete) onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('af247_loader_seen', 'true');
        gsap.to('#loading-screen', {
          opacity: 0,
          scale: 1.05,
          duration: 0.6,
          ease: 'power3.inOut',
          onComplete: () => {
            setIsVisible(false);
            if (onComplete) onComplete();
          },
        });
      },
    });

    // Logo outline draw and text fill animation
    tl.fromTo(
      '.loader-icon-arc',
      { strokeDasharray: 100, strokeDashoffset: 100 },
      { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }
    )
      .fromTo(
        '.loader-icon-dot',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' },
        '-=0.3'
      )
      .fromTo(
        '.loader-text-brand',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      )
      .fromTo(
        '.loader-bar-fill',
        { width: '0%' },
        { width: '100%', duration: 0.8, ease: 'power2.inOut' },
        '-=0.4'
      );
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      id="loading-screen"
      className="fixed inset-0 z-[10000] bg-[#1a1a1a] flex flex-col items-center justify-center p-6 text-white select-none"
    >
      <div className="flex flex-col items-center max-w-sm w-full space-y-6 text-center">
        {/* Animated Brand Mark */}
        <div className="relative w-16 h-16 rounded-2xl bg-[#141414] border border-white/10 p-3 flex items-center justify-center shadow-2xl shadow-orange-500/10">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              className="loader-icon-arc"
              d="M 28 10 L 72 10 C 79 10 85 16 85 23 L 85 54 C 85 58 82 61 78.5 61 C 75 61 72 58 72 54 L 72 23 C 72 21.5 70.5 20 69 20 L 28 20 C 24.5 20 21.5 17.5 21.5 15 C 21.5 12.5 24.5 10 28 10 Z"
              fill="#ECEAE1"
            />
            <path
              className="loader-icon-dot"
              d="M 22 90 L 22 18 C 22 26 35 30 35 44 L 64 44 C 57 47 57 55 64 58 L 35 58 L 35 75 Z"
              fill="#FF7347"
            />
          </svg>
        </div>

        {/* Brand Text */}
        <div className="loader-text-brand flex flex-col items-center">
          <div className="font-heading font-extrabold text-2xl tracking-tight text-white">
            Aligned Flow <span className="text-[#FF7F50]">247</span>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-1">
            Conversion Architecture & Persuasion
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mt-4">
          <div className="loader-bar-fill h-full bg-gradient-to-r from-[#0A6B7C] to-[#FF7F50] rounded-full w-0" />
        </div>
      </div>
    </div>
  );
};
