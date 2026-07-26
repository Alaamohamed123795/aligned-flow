import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from './MagneticButton';
import { ChevronDown } from 'lucide-react';
import { useScrollTextAnim } from '../hooks/useScrollTextAnim';

gsap.registerPlugin(ScrollTrigger);

export interface DiscoverySectionProps {
  onOpenConsultation: () => void;
}

const CollapsibleL2 = ({ title, symptoms, colorClass }: { title: string; symptoms: string[]; colorClass: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);

  const toggle = () => {
    setIsOpen((state) => !state);
    if (!isOpen) {
      gsap.to(contentRef.current, { height: 'auto', duration: 0.35, ease: 'power2.out' });
      gsap.to(chevronRef.current, { rotation: 180, duration: 0.25 });
    } else {
      gsap.to(contentRef.current, { height: 0, duration: 0.35, ease: 'power2.inOut' });
      gsap.to(chevronRef.current, { rotation: 0, duration: 0.25 });
    }
  };

  return (
    <div className={`border-l-4 ${colorClass} bg-white rounded-3xl overflow-hidden shadow-sm`}>
      <button onClick={toggle} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-gray-500">{title}</p>
          <p className="mt-2 text-sm font-semibold text-gray-900">Symptoms</p>
        </div>
        <ChevronDown ref={chevronRef} className="w-5 h-5 text-gray-500" />
      </button>
      <div ref={contentRef} className="h-0 overflow-hidden transition-all duration-300">
        <ul className="px-6 pb-5 pt-2 space-y-3 text-sm text-gray-700 list-disc pl-5">
          {symptoms.map((symptom, index) => (
            <li key={index}>{symptom}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const CollapseSection = ({ trigger, children }: { trigger: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);

  const toggle = () => {
    setIsOpen((state) => !state);
    if (!isOpen) {
      gsap.to(contentRef.current, { height: 'auto', opacity: 1, duration: 0.35, ease: 'power2.out' });
      gsap.to(chevronRef.current, { rotation: 180, duration: 0.25 });
    } else {
      gsap.to(contentRef.current, { height: 0, opacity: 0, duration: 0.35, ease: 'power2.inOut' });
      gsap.to(chevronRef.current, { rotation: 0, duration: 0.25 });
    }
  };

  return (
    <div className="mt-6">
      <button onClick={toggle} className="inline-flex items-center gap-2 text-lg font-semibold text-[#074f5c] hover:text-[#0a5f70] transition">
        {trigger}
        <ChevronDown ref={chevronRef} className="w-5 h-5 text-[#074f5c]" />
      </button>
      <div ref={contentRef} className="h-0 opacity-0 overflow-hidden">
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
};

const SectionHeading = ({ label, headline, subheading }: { label: string; headline: string; subheading: string }) => (
  <div className="text-center mb-20 max-w-3xl mx-auto space-y-4">
    <span className="inline-flex items-center rounded-full border border-[#074f5c]/25 bg-[#074f5c]/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.35em] text-[#074f5c]">
      {label}
    </span>
    <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">{headline}</h2>
    <p className="text-xl text-gray-600 font-medium">{subheading}</p>
  </div>
);

export const DiscoverySection: React.FC<DiscoverySectionProps> = ({ onOpenConsultation }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<HTMLDivElement[]>([]);

  useScrollTextAnim(containerRef);

  useEffect(() => {
    stepRefs.current.forEach((step) => {
      if (step) {
        gsap.fromTo(
          step,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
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
    if (el && !stepRefs.current.includes(el)) {
      stepRefs.current.push(el);
    }
  };

  return (
    <section className="py-24 bg-[#ECEAE1]" ref={containerRef}>
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          label="Consult"
          headline="Value From Day One"
          subheading="Custom solution provided upon diagnosis."
        />

        <div className="space-y-12">
          <div
            ref={addToRefs}
            className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-8 md:p-10 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.08)]"
          >
            <div className="absolute -top-5 left-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#074f5c] text-white text-2xl font-black shadow-xl">
              01
            </div>
            <div className="ml-0 md:ml-6 pt-6">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Free 30-min consult</h3>
              <p className="text-lg text-gray-700 mb-6">Book the call if any of this sounds familiar:</p>
              <MagneticButton
                onClick={onOpenConsultation}
                className="mb-8 inline-flex rounded-full bg-[#FF7F50] px-8 py-4 text-lg font-bold text-white shadow-[0_16px_40px_-24px_rgba(255,127,80,0.7)] transition hover:bg-[#e05c28]"
              >
                Book the call
              </MagneticButton>

              <CollapseSection trigger="Book the call if any of this sounds familiar:">
                <div className="grid gap-4 sm:grid-cols-3">
                  <CollapsibleL2
                    title="Slow, Broken & Invisible"
                    colorClass="border-red-500"
                    symptoms={[
                      "Google is burying you because your site screams 'bad experience'.",
                      "Your ad budget is feeding a site that leaks faster than it converts.",
                      "Clients are slipping through the cracks and you can't see it.",
                    ]}
                  />
                  <CollapsibleL2
                    title="Traffic but No Traction"
                    colorClass="border-orange-500"
                    symptoms={[
                      "Tired of explaining what your business does because your site won't do it for you.",
                      "Getting traffic but zero qualified leads.",
                      "Leads show up to sales calls with no idea what you actually offer.",
                    ]}
                  />
                  <CollapsibleL2
                    title="Outdated & Embarrassing"
                    colorClass="border-teal-500"
                    symptoms={[
                      "Expensive website, and you still hesitate to send people there.",
                      "Losing deals to competitors with better sites and weaker services.",
                      "Your business evolved but your website is frozen in time.",
                    ]}
                  />
                </div>
              </CollapseSection>
            </div>
          </div>

          <div
            ref={addToRefs}
            className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-8 md:p-10 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.08)]"
          >
            <div className="absolute -top-5 left-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#074f5c] text-white text-2xl font-black shadow-xl">
              02
            </div>
            <div className="ml-0 md:ml-6 pt-6">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">We Diagnose Your Site</h3>
              <p className="text-lg text-gray-700 mb-6">12-hours before the call. We audit:</p>
              <CollapseSection trigger="Audit scope (click to expand)">
                <ul className="list-disc space-y-3 pl-6 text-gray-700">
                  <li>Messaging and persuasion layer</li>
                  <li>User Experience (UX / UI)</li>
                  <li>Performance and load speed</li>
                  <li>Site Security and threat reports</li>
                  <li>Technical & on-page SEO gaps</li>
                  <li>Mobile traffic leakage</li>
                </ul>
              </CollapseSection>
            </div>
          </div>

          <div
            ref={addToRefs}
            className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-8 md:p-10 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.08)]"
          >
            <div className="absolute -top-5 left-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#074f5c] text-white text-2xl font-black shadow-xl">
              03
            </div>
            <div className="ml-0 md:ml-6 pt-6">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">The Call</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                No pitch deck. No sales pressure. Worst case, you walk away with a clear roadmap.
              </p>
            </div>
          </div>

          <div
            ref={addToRefs}
            className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-8 md:p-10 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.08)]"
          >
            <div className="absolute -top-5 left-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#074f5c] text-white text-2xl font-black shadow-xl">
              04
            </div>
            <div className="ml-0 md:ml-6 pt-6">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Decision</h3>
              <p className="text-lg text-gray-700 mb-6">
                If we’re the right fit to work together, your business gets treated like our own:
              </p>
              <CollapseSection trigger="What you get">
                <div className="grid gap-4 text-gray-700">
                  <div className="flex gap-3 rounded-3xl bg-[#f7fafc] p-5">
                    <div className="h-3 w-3 mt-2 rounded-full bg-[#FF7F50]" />
                    <p>Full visibility, without you having to chase it.</p>
                  </div>
                  <div className="flex gap-3 rounded-3xl bg-[#f7fafc] p-5">
                    <div className="h-3 w-3 mt-2 rounded-full bg-[#FF7F50]" />
                    <p>We own the outcome, not the slice that fits neatly inside the scope document.</p>
                  </div>
                </div>
              </CollapseSection>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverySection;
