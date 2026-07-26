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

const Collapsible: React.FC<CollapsibleProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(contentRef.current, {
        height: 'auto',
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
      });
      gsap.to(iconRef.current, {
        rotation: 180,
        duration: 0.3,
        ease: 'power2.inOut',
      });
    } else {
      gsap.to(contentRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'power3.inOut',
      });
      gsap.to(iconRef.current, {
        rotation: 0,
        duration: 0.3,
        ease: 'power2.inOut',
      });
    }
  }, [isOpen]);

  return (
    <div className="border border-gray-100 rounded-lg overflow-hidden mb-4 bg-white/50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
      >
        <span>{title}</span>
        <ChevronDown ref={iconRef} className="w-5 h-5 text-teal-600 flex-shrink-0" />
      </button>
      <div
        ref={contentRef}
        className="h-0 opacity-0 overflow-hidden"
      >
        <div className="p-4 pt-0 text-gray-600">
          {children}
        </div>
      </div>
    </div>
  );
};

const SectionBreak: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-4 my-16">
    <div className="bg-gray-900 text-teal-400 font-bold tracking-widest uppercase text-sm px-6 py-2 rounded-full border border-teal-500/30 shadow-[0_0_15px_rgba(20,184,166,0.15)] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-transparent"></div>
      <span className="relative z-10">{label}</span>
    </div>
    <div className="h-[2px] flex-1 bg-gradient-to-r from-teal-500/50 to-transparent rounded-full"></div>
  </div>
);

export function SolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);

  useScrollTextAnim(sectionRef);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepsRef.current.forEach((step, index) => {
        gsap.fromTo(
          step,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !stepsRef.current.includes(el)) {
      stepsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="py-24" style={{ backgroundColor: '#ECEAE1' }}>
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-sm font-semibold tracking-wider uppercase mb-6 shadow-sm">
            Solution
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Fix The <span className="scroll-hl text-teal-800">Communication Layer</span> First
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed font-medium">
            The right message on a plain page outsells the wrong message on a beautiful one. Every time.
          </p>
        </div>

        {/* Research Section */}
        <SectionBreak label="Research" />

        <div 
          ref={addToRefs}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border-l-8 border-teal-500 relative mb-12 transform transition-all duration-300 hover:shadow-2xl"
        >
          <div className="flex flex-col md:flex-row gap-6 md:items-start mb-8">
            <div className="bg-teal-600 text-white font-black text-2xl px-5 py-3 rounded-xl shadow-lg shrink-0 w-max">
              05
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">The Foundation</h3>
              <p className="text-lg text-gray-600 font-medium italic border-l-4 border-gray-200 pl-4 py-1">
                "This phase determines everything else. Weak foundation = fragile house."
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <Collapsible title="What it costs you: 2.5 hours">
              <ul className="list-disc pl-5 space-y-2">
                <li>x5 30-minute stakeholder interviews</li>
                <li>You consent to interview your best client. We need their exact words, not your version of them.</li>
              </ul>
            </Collapsible>

            <Collapsible title="What we build">
              <ul className="list-disc pl-5 space-y-2">
                <li>ICP (Ideal Client Profile)</li>
                <li>GTM (go-to-market) position</li>
                <li>Competitive landscape</li>
                <li>Your market presence</li>
                <li>Live message testing. We survey real people outside your business, online and in-person, to find out which messages actually land the best.</li>
              </ul>
            </Collapsible>

            <Collapsible title="Additional step specifically for technical businesses">
              <p>
                Build a custom technical translation database using our internal framework. Our marketers learn and visualize your business technically before pulling any psychological levers. This is why we produce consistent results in technical markets where most agencies guess.
              </p>
            </Collapsible>
          </div>
        </div>

        {/* Message Section */}
        <SectionBreak label="Message" />

        <div 
          ref={addToRefs}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border-l-8 border-teal-500 relative mb-12 transform transition-all duration-300 hover:shadow-2xl"
        >
          <div className="flex flex-col md:flex-row gap-6 md:items-start mb-8">
            <div className="bg-teal-600 text-white font-black text-2xl px-5 py-3 rounded-xl shadow-lg shrink-0 w-max">
              06
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">Brand Playbook</h3>
              <p className="text-lg text-gray-600 font-medium italic border-l-4 border-gray-200 pl-4 py-1">
                "Your first tangible deliverable that works everywhere: marketing, sales, proposals, website."
              </p>
            </div>
          </div>

          <Collapsible title="Brand Playbook Details">
            <ul className="list-disc pl-5 space-y-2">
              <li>Covers positioning and messaging for every scenario. Your single source of truth</li>
              <li>Sharper client-facing communication across writing, calls, and in-person</li>
              <li>Several clients told us it cut their new-hire training time significantly</li>
            </ul>
          </Collapsible>
        </div>

        <div 
          ref={addToRefs}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border-l-8 border-teal-500 relative transform transition-all duration-300 hover:shadow-2xl"
        >
          <div className="flex flex-col md:flex-row gap-6 md:items-start mb-8">
            <div className="bg-teal-600 text-white font-black text-2xl px-5 py-3 rounded-xl shadow-lg shrink-0 w-max">
              07
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">Website Copy</h3>
              <p className="text-lg text-gray-600 font-medium italic border-l-4 border-gray-200 pl-4 py-1">
                "We write → we review → you approve → we implement."
              </p>
            </div>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
            <ul className="list-disc pl-5 space-y-3 text-gray-700">
              <li>Words clear enough to understand and compelling enough to act on</li>
              <li>You don't need an $18,000 budget to start. Begin with the pages that matter most</li>
              <li>The strategy is built to scale. When you add pages or channels later, nothing gets re-done</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
