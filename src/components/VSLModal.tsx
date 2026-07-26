import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, X, ArrowUpRight } from 'lucide-react';
import { VSL_SCRIPT_V1, VSL_SCRIPT_V2, SITE_INFO } from '../data/content';
import { VSLScriptLine } from '../types';

interface VSLModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const VSLModal: React.FC<VSLModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation,
}) => {
  const [activeVersion, setActiveVersion] = useState<'v1' | 'v2'>('v1');
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeLineIndex, setActiveLineIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const script: VSLScriptLine[] = activeVersion === 'v1' ? VSL_SCRIPT_V1 : VSL_SCRIPT_V2;

  // Auto advance scene simulation
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveLineIndex((line) => {
            if (line < script.length - 1) {
              return line + 1;
            } else {
              setIsPlaying(false);
              return 0;
            }
          });
          return 0;
        }
        return prev + 2.5; // ~4 second scene duration
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isOpen, isPlaying, activeLineIndex, script.length]);

  if (!isOpen) return null;

  const currentLine = script[activeLineIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1a1a1a]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#1a1a1a] text-white rounded-2xl shadow-2xl overflow-hidden border border-[#0A6B7C]/30 flex flex-col max-h-[90vh]">
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#074f5c]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#FF7F50] flex items-center justify-center text-white font-bold text-xs shadow-sm animate-pulse">
              VSL
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-white">
                Aligned Flow 247 — Presentation
              </h3>
              <p className="text-xs text-[#cad7d2]">
                Runtime: ~2:15 · High-Impact CRO Architecture
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Canvas Stage / Motion Graphics Simulation */}
        <div className="relative aspect-video bg-[#051f25] flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#0A6B7C_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

          {/* Center Graphic Visual Stage */}
          <div className="relative z-10 my-auto text-center max-w-2xl mx-auto py-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#074f5c]/60 border border-[#0A6B7C]/40 backdrop-blur-md shadow-2xl mb-4">
              {/* Dynamic Visual Simulation based on active index */}
              {activeLineIndex === 0 && (
                <div className="space-y-4">
                  <div className="inline-block px-4 py-1.5 rounded-lg bg-red-500/20 text-red-400 font-mono text-sm border border-red-500/30">
                    INVOICE: WEBSITE DEVELOPMENT $10,000+
                  </div>
                  <div className="h-16 flex items-end justify-center gap-2 pt-2">
                    <div className="w-8 bg-teal-500/30 rounded-t h-12"></div>
                    <div className="w-8 bg-teal-500/30 rounded-t h-10"></div>
                    <div className="w-8 bg-red-500 rounded-t h-2 animate-pulse"></div>
                    <div className="w-8 bg-red-500 rounded-t h-1"></div>
                  </div>
                  <p className="text-xs text-red-300 font-semibold uppercase tracking-widest">
                    FLATLINE CONVERSION RATE: 0.68%
                  </p>
                </div>
              )}

              {activeLineIndex === 1 && (
                <div className="space-y-4">
                  <div className="flex justify-around items-center text-xs">
                    <div className="text-emerald-400 font-bold">Traffic Spent: +350%</div>
                    <div className="text-red-400 font-bold">Leads Generated: 0</div>
                  </div>
                  <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden p-0.5 border border-white/10">
                    <div className="bg-gradient-to-r from-teal-500 to-red-500 h-full rounded-full w-3/4 animate-pulse"></div>
                  </div>
                  <p className="text-xs text-gray-300">
                    The gap widens: paying for clicks that bounce in 4 seconds.
                  </p>
                </div>
              )}

              {activeLineIndex === 2 && (
                <div className="space-y-3">
                  <div className="text-4xl sm:text-5xl font-extrabold text-[#FF7F50] font-heading tracking-tight animate-bounce">
                    4 SECONDS
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Before a prospect closes your tab. Are you answering: "Is this for me?"
                  </p>
                </div>
              )}

              {activeLineIndex === 3 && (
                <div className="space-y-3">
                  <div className="inline-block text-xs uppercase bg-[#FF7F50] text-white px-3 py-1 rounded font-bold">
                    DOCTIFY HEALTH PROOF
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-heading">
                    0.68% → 1.50%
                  </div>
                  <p className="text-xs text-emerald-200">
                    Conversion doubled. Zero code or design changes. Same traffic.
                  </p>
                </div>
              )}

              {activeLineIndex >= 4 && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-left">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <div className="text-xs text-gray-400 font-bold uppercase">The Chassis</div>
                      <div className="text-sm font-bold text-gray-200">Design & Aesthetics</div>
                    </div>
                    <div className="p-3 bg-[#FF7F50]/20 rounded-xl border border-[#FF7F50]/40">
                      <div className="text-xs text-[#FF7F50] font-bold uppercase">The Engine</div>
                      <div className="text-sm font-bold text-white">Persuasion Architecture</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Kinetic Captions */}
              <p className="text-base sm:text-lg font-medium text-white italic mt-4 leading-relaxed">
                "{currentLine.spokenText}"
              </p>
            </div>
          </div>

          {/* Bottom Controls Bar */}
          <div className="relative z-10 flex flex-col gap-3">
            {/* Timeline Progress Bar */}
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden cursor-pointer">
              <div
                className="bg-[#FF7F50] h-full transition-all duration-100 shadow-glow"
                style={{
                  width: `${
                    ((activeLineIndex + progress / 100) / script.length) * 100
                  }%`,
                }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-gray-300">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 rounded-full bg-[#FF7F50] hover:bg-[#e05c28] text-white transition-all shadow-md active:scale-95"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <span className="font-mono">
                  Scene {activeLineIndex + 1} / {script.length}
                </span>
              </div>

              {/* Direct CTA inside VSL Modal */}
              <button
                onClick={() => {
                  onClose();
                  onOpenConsultation();
                }}
                className="bg-[#e05c28] hover:bg-[#FF7F50] text-white px-4 py-2 rounded-lg font-bold text-xs tracking-wide shadow-md flex items-center gap-1 transition-all active:scale-95"
              >
                <span>Book Free Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
