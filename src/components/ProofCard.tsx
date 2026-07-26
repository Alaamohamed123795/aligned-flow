import React, { useEffect, useRef } from 'react';
import { Star, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProofItem } from '../types';
import { AnimatedGraphic } from './AnimatedGraphic';

gsap.registerPlugin(ScrollTrigger);

interface ProofCardProps {
  proof: ProofItem;
  variant?: 'teal' | 'dark' | 'light';
}

export const ProofCard: React.FC<ProofCardProps> = ({
  proof,
  variant = 'dark',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const metricNumRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Number Counter Animation
    const ctx = gsap.context(() => {
      // Check if metric has number
      const numericMatch = proof.metric.match(/([\$\+]*)([\d\.,]+)(%*)/);
      if (numericMatch && metricNumRef.current) {
        const prefix = numericMatch[1] || '';
        const rawNum = parseFloat(numericMatch[2].replace(/,/g, ''));
        const suffix = numericMatch[3] || '';

        if (!isNaN(rawNum)) {
          const obj = { val: 0 };

          ScrollTrigger.create({
            trigger: card,
            start: 'top 80%',
            onEnter: () => {
              gsap.to(obj, {
                val: rawNum,
                duration: 2.2,
                ease: 'power2.out',
                onUpdate: () => {
                  if (metricNumRef.current) {
                    const formatted =
                      rawNum > 100
                        ? Math.round(obj.val).toLocaleString()
                        : rawNum % 1 !== 0
                        ? obj.val.toFixed(2)
                        : Math.round(obj.val).toString();
                    metricNumRef.current.textContent = `${prefix}${formatted}${suffix}`;
                  }
                },
              });
            },
            once: true,
          });
        }
      }
    }, cardRef);

    return () => ctx.revert();
  }, [proof.metric]);

  const isDark = variant === 'dark' || variant === 'teal';

  return (
    <div
      ref={cardRef}
      className={`proof-section proof-card rounded-2xl p-8 sm:p-12 relative overflow-hidden transition-all duration-300 card-shadow-hover ${
        isDark
          ? 'bg-[#1a1a1a] text-white border border-white/10'
          : 'bg-[#1a1a1a] text-white border border-[#0A6B7C]/30'
      }`}
    >
      {/* Orange Accent Gradient Line on Left */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#FF7F50] via-[#e05c28] to-[#0A6B7C]" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 pl-2">
        {/* Quote & Details Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#FF7F50] text-[#FF7F50]" />
              ))}
            </div>
            <AnimatedGraphic type="proof-check" />
          </div>

          <blockquote className="text-base sm:text-lg lg:text-xl font-medium italic text-gray-100 leading-relaxed border-l-2 border-[#0A6B7C] pl-4 py-1">
            "{proof.quote}"
          </blockquote>

          {/* Rate Transition Graphic if applicable (Proof 2: 0.68% -> 1.5%) */}
          {proof.metric.includes('1.5%') && (
            <div className="proof-rate-reveal flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 w-fit my-2 font-mono-num text-xs sm:text-sm">
              <span className="text-gray-400 line-through">0.68% Baseline</span>
              <ArrowRight className="w-4 h-4 text-[#FF7F50]" />
              <span className="text-[#FF7F50] font-extrabold text-base">1.50% Conversion Rate</span>
            </div>
          )}

          {/* Author Details */}
          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-[#0A6B7C] text-white font-bold flex items-center justify-center text-sm shadow">
              {proof.author.charAt(0)}
            </div>
            <div>
              <div className="font-extrabold text-sm text-white">{proof.author}</div>
              <div className="text-xs text-gray-400 font-medium">
                {proof.role} <span className="text-[#FF7F50]">@</span> {proof.company}
              </div>
            </div>
          </div>

          {proof.details && (
            <p className="text-xs text-gray-400 pt-3 border-t border-white/10 leading-relaxed">
              {proof.details}
            </p>
          )}
        </div>

        {/* Big Metric Box Column */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="w-full p-6 sm:p-8 rounded-2xl bg-[#074f5c]/80 border border-[#0A6B7C] text-center flex flex-col items-center justify-center shadow-xl relative overflow-hidden">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300 mb-1">
              PROVEN BUSINESS RESULT
            </span>

            {/* Metric Number in DM Mono / Orange */}
            <div
              ref={metricNumRef}
              className="proof-metric text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#FF7F50] font-mono-num my-1 tracking-tight"
            >
              {proof.metric}
            </div>

            {proof.subMetric && (
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#e6f4f7] mt-1">
                {proof.subMetric}
              </div>
            )}

            {proof.badge && (
              <div className="mt-3 px-3 py-1 rounded-full bg-[#FF7F50]/20 border border-[#FF7F50]/40 text-[#FF7F50] text-[11px] font-extrabold uppercase tracking-wider">
                {proof.badge}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
