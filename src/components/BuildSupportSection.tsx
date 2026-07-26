import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { useScrollTextAnim } from '../hooks/useScrollTextAnim';

gsap.registerPlugin(ScrollTrigger);

interface CollapsibleProps {
  title: string;
  children: React.ReactNode;
}

const DarkCollapsible: React.FC<CollapsibleProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(contentRef.current, {
        height: 'auto',
        opacity: 1,
        duration: 0.35,
        ease: 'power2.out',
      });
      gsap.to(iconRef.current, {
        rotation: 180,
        duration: 0.25,
        ease: 'power2.out',
      });
    } else {
      gsap.to(contentRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: 'power2.inOut',
      });
      gsap.to(iconRef.current, {
        rotation: 0,
        duration: 0.25,
        ease: 'power2.inOut',
      });
    }
  }, [isOpen]);

  return (
    <div className="border border-white/10 rounded-3xl overflow-hidden mb-4 bg-white/5 shadow-sm">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex justify-between items-center p-4 text-left font-semibold text-white hover:bg-white/10 transition"
      >
        <span>{title}</span>
        <ChevronDown ref={iconRef} className="w-5 h-5 text-orange-400" />
      </button>
      <div ref={contentRef} className="h-0 opacity-0 overflow-hidden">
        <div className="p-4 pt-0 text-gray-300">{children}</div>
      </div>
    </div>
  );
};

const SectionBreak: React.FC<{ label: string; color: 'orange' | 'teal' }> = ({ label, color }) => {
  const lineColor = color === 'orange' ? 'from-orange-500/50' : 'from-teal-500/50';
  const labelColor = color === 'orange' ? 'text-orange-300 border-orange-500/30 bg-orange-500/10' : 'text-teal-300 border-teal-500/30 bg-teal-500/10';

  return (
    <div className="flex items-center gap-4 my-16">
      <div className={`rounded-full border px-6 py-2 text-sm font-bold uppercase tracking-[0.35em] ${labelColor}`}>
        {label}
      </div>
      <div className={`h-[2px] flex-1 bg-gradient-to-r ${lineColor} to-transparent rounded-full`} />
    </div>
  );
};

interface BuildSupportSectionProps {
  readonly onOpenConsultation: () => void;
}

export function BuildSupportSection({ onOpenConsultation }: BuildSupportSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);

  useScrollTextAnim(sectionRef);

  useEffect(() => {
    stepsRef.current.forEach((step) => {
      if (step) {
        gsap.fromTo(
          step,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 90%',
            },
          }
        );
      }
    });
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !stepsRef.current.includes(el)) {
      stepsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-[#1a1a1a]">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-0 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-500/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 h-96 w-96 translate-x-1/2 rounded-full bg-teal-500/5 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 px-6">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Copy is the <span className="text-orange-400">engine</span>. Design is the chassis.
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed font-medium">
            Design that complements your message instead of competing with it.
          </p>
        </div>

        <SectionBreak label="Build" color="orange" />

        <div
          ref={addToRefs}
          className="rounded-[2rem] border border-white/10 bg-[#242424] p-8 md:p-10 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.55)] mb-12"
        >
          <div className="absolute top-0 right-0 translate-x-2 -translate-y-1/2">
            <div className="hidden rounded-full bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-lg whitespace-nowrap sm:inline-block">
              100% clean code. Zero bloated page builders.
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 md:items-start mb-8">
            <div className="rounded-3xl bg-black px-5 py-3 text-2xl font-black text-orange-400 shadow-lg w-max border border-orange-500/20">
              08
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white mb-3">Website Design + Build</h3>
              <p className="text-lg text-gray-400 italic border-l-4 border-gray-600 pl-4 py-1">
                Diagnosis in step 2 tells us whether you even need this.
              </p>
              <div className="mt-4 sm:hidden">
                <span className="inline-flex rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                  100% clean code. Zero bloated page builders.
                </span>
              </div>
            </div>
          </div>

          <DarkCollapsible title="What this step includes">
            <ul className="list-disc pl-5 space-y-3 text-gray-200">
              <li>We design the pages in scope. You approve.</li>
              <li>We build and test. You approve.</li>
              <li>We launch. Then we test again.</li>
            </ul>
          </DarkCollapsible>
        </div>

        <SectionBreak label="Support" color="teal" />

        <div
          ref={addToRefs}
          className="rounded-[2rem] border border-white/10 bg-[#242424] p-8 md:p-10 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.55)]"
        >
          <div className="flex flex-col md:flex-row gap-6 md:items-start mb-8">
            <div className="rounded-3xl bg-black px-5 py-3 text-2xl font-black text-teal-400 shadow-lg w-max border border-teal-500/20">
              09
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white mb-3">6 Weeks Post-Launch Support</h3>
              <p className="text-lg text-gray-400 italic border-l-4 border-gray-600 pl-4 py-1">
                A launch isn't a result. Here's what we actually measure:
              </p>
            </div>
          </div>

          <DarkCollapsible title="What we measure">
            <ul className="list-disc pl-5 space-y-2 grid sm:grid-cols-2 gap-x-4 text-gray-200">
              <li>Conversion rate</li>
              <li>Number of sales calls booked</li>
              <li>Lead quality</li>
              <li>Sales cycle duration</li>
              <li>Traffic volume</li>
              <li>Other metrics deemed relevant in steps 2 and 5</li>
            </ul>
          </DarkCollapsible>

          <div className="mt-10 text-center">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-orange-400"
            >
              Book a launch clarity call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
