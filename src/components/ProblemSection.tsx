import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatedGraphic } from './AnimatedGraphic';
import { ChevronDown } from 'lucide-react';
import { useScrollTextAnim } from '../hooks/useScrollTextAnim';

gsap.registerPlugin(ScrollTrigger);

export const ProblemSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);

  useScrollTextAnim(sectionRef);

  useEffect(() => {
    if (leftColRef.current && rightColRef.current) {
      gsap.fromTo(
        leftColRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        rightColRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }
  }, []);

  const toggleContent = () => {
    if (!isOpen) {
      setIsOpen(true);
      gsap.to(contentRef.current, {
        height: 'auto',
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => ScrollTrigger.refresh()
      });
      gsap.to(chevronRef.current, { rotation: 180, duration: 0.3 });
    } else {
      gsap.to(contentRef.current, {
        height: 0,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => {
          setIsOpen(false);
          ScrollTrigger.refresh();
        }
      });
      gsap.to(chevronRef.current, { rotation: 0, duration: 0.3 });
    }
  };

  return (
    <section ref={sectionRef} className="relative py-24 bg-gradient-to-br from-[#064055] via-[#074f5c] to-[#0f6b7d] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,127,80,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(0,255,204,0.12),transparent_28%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[520px] h-[520px] rounded-full bg-[#FF7F50] mix-blend-screen filter blur-[160px] opacity-20 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[640px] h-[640px] rounded-full bg-[#0a7a8f] mix-blend-screen filter blur-[220px] opacity-28 translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column */}
          <div ref={leftColRef} className="space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center rounded-full border border-[#FF7F50]/30 bg-[#FF7F50]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[#FF7F50]">
                Problem
              </span>
              <span className="text-sm uppercase tracking-[0.35em] text-white/60">
                Why your website feels stuck
              </span>
            </div>

            <div className="space-y-6 max-w-3xl">
              <h2 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-[-0.03em]">
                Nobody Built Your Website to{' '}
                <span className="bg-gradient-to-r from-[#FF7F50] via-[#ff9665] to-[#e05c28] bg-clip-text text-transparent">
                  Sell
                </span>
              </h2>
              <p className="text-xl text-white/80 leading-relaxed">
                You invested in a website that looks premium, then watched the funnel freeze: low leads, stagnant conversions, and no real revenue lift.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { label: 'Design', value: 'Looks great in a portfolio' },
                { label: 'Traffic', value: 'Same visitors, same results' },
                { label: 'Outcome', value: 'Built like a brochure' },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_50px_-35px_rgba(0,0,0,0.6)]">
                  <p className="text-xs uppercase tracking-[0.35em] text-[#A7E5FF]/60">
                    {item.label}
                  </p>
                  <p className="mt-3 text-base leading-7 text-white/85 font-medium">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <button
                onClick={toggleContent}
                className="group inline-flex items-center gap-2 rounded-full border border-[#FF7F50]/40 bg-white/5 px-5 py-3 text-lg font-semibold text-[#FF7F50] transition duration-300 hover:border-[#FF7F50] hover:bg-[#FF7F50]/12"
              >
                <span>{isOpen ? 'Hide details' : 'Read more'}</span>
                <ChevronDown ref={chevronRef} className="w-5 h-5 transition-transform duration-300" />
              </button>

              <div ref={contentRef} className="overflow-hidden h-0 transition-all duration-500">
                <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_-60px_rgba(255,127,80,0.45)] backdrop-blur-xl">
                  <p className="text-lg leading-relaxed text-white/80">
                    The agency delivers something that looks great in their portfolio. Everyone celebrates the launch.
                  </p>
                  <p className="text-lg leading-relaxed text-white/80">
                    Then three months passed. Same lead flow. Same conversion rate. Same frustration.
                  </p>
                  <p className="text-lg leading-relaxed text-white/80">
                    So you assume it's a traffic problem. You spend on ads. Hire an SEO agency. Post content consistently. And still… the website sits there like a digital brochure, looking pretty and converting nobody.
                  </p>
                  <div className="rounded-[1.75rem] border-l-4 border-[#FF7F50] bg-[#0c4d5d]/95 p-6">
                    <p className="text-white font-bold text-xl leading-relaxed">
                      The problem was never traffic. It was rarely your design. The problem was that nobody built the website to sell.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div ref={rightColRef} className="relative h-auto min-h-[340px] md:min-h-[420px] lg:h-[580px] flex items-center justify-center">
            <div className="absolute inset-x-10 top-8 h-[420px] rounded-[3rem] bg-white/5 blur-3xl opacity-30" />
            <div className="relative w-full max-w-md rounded-[2.5rem] border border-white/10 bg-[#082c38]/95 p-8 shadow-[0_40px_110px_-80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <div className="absolute -left-6 top-10 rounded-[1.75rem] border border-[#FF7F50]/30 bg-[#06191f]/95 px-4 py-3 text-sm text-white/80 shadow-xl">
                68% of sites fail to convert
              </div>
              <div className="absolute -right-6 bottom-10 rounded-[1.75rem] border border-[#0AFFD1]/30 bg-[#06191f]/95 px-4 py-3 text-sm text-white/80 shadow-xl">
                Built to sell, not just to shine
              </div>
              <div className="relative w-full h-full flex items-center justify-center">
                <AnimatedGraphic type="flatline-graph" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
