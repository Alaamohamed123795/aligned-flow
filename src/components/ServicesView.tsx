import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Target, MessageSquare, PenTool, Layout, Code, CheckCircle2, XCircle } from 'lucide-react';
import { APPLICATION_CHANNELS } from '../data/content';
import { useScrollTextAnim } from '../hooks/useScrollTextAnim';

gsap.registerPlugin(ScrollTrigger);

interface ServicesViewProps {
  onOpenConsultation: () => void;
}

export function ServicesView({ onOpenConsultation }: ServicesViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useScrollTextAnim(containerRef);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // Reveal animations for individual elements
      gsap.utils.toArray('.reveal-up').forEach((elem: any) => {
        gsap.fromTo(elem,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: elem,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
      
      // Stagger animations for card groups
      gsap.utils.toArray('.stagger-container').forEach((container: any) => {
        const cards = container.querySelectorAll('.stagger-card');
        gsap.fromTo(cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#faf9f6]">
      {/* Hero Section */}
      <section className="bg-[#074f5c] text-white pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        {/* Abstract background elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-800/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 rounded-bl-full pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium tracking-wide mb-8 reveal-up backdrop-blur-sm">
            Expert Conversion Architecture
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight reveal-up text-white">
            Your Website Should Be <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-300">
              Your Best Salesperson
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-teal-100 max-w-3xl mx-auto mb-12 font-light leading-relaxed reveal-up">
            Most websites have a conversion problem because they focus on aesthetics over psychology. 
            We re-engineer your digital presence to drive measurable growth.
          </p>
          <div className="flex flex-col items-center justify-center reveal-up">
            <button 
              onClick={onOpenConsultation}
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/30 flex items-center gap-3 group"
            >
              Free Consultation 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="mt-6 text-teal-200/80 text-sm font-medium">
              Before optimizing your site, we fix its underlying communication stack
            </p>
          </div>
        </div>
      </section>

      {/* The Stack Section */}
      <section className="py-24 px-6 md:px-12 bg-[#faf9f6]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-widest uppercase mb-6 reveal-up border border-orange-200">
              The Stack
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 reveal-up">
              Three Core Services. One Sequence.
            </h2>
            <p className="text-xl text-gray-600 reveal-up">
              These aren't a menu. They stack in order, and skipping a layer is why most marketing spend underperforms.
            </p>
          </div>

          <div className="flex flex-col gap-16 stagger-container">
            {/* Service 01 */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border border-gray-100 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 stagger-card relative">
              <div className="absolute top-0 right-0 bg-[#074f5c] text-white text-6xl font-black p-8 rounded-bl-3xl opacity-10">01</div>
              <div className="p-10 md:p-14">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center text-[#074f5c]">
                    <Target className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">Brand Positioning</h3>
                    <p className="text-orange-500 font-semibold tracking-wide text-sm uppercase mt-1">The Decision Layer</p>
                  </div>
                </div>
                <p className="text-xl text-gray-600 mb-10 max-w-4xl leading-relaxed">
                  We define the 'category of one' where you aren't just better than competitors—you are fundamentally different. Get this wrong and everything downstream is expensive noise.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#074f5c]" /> Who You're For
                    </h4>
                    <p className="text-gray-600 text-sm">Identifying the exact psychographics of buyers who will value your solution the most.</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <XCircle className="w-5 h-5 text-red-500" /> Who You're Not For
                    </h4>
                    <p className="text-gray-600 text-sm">Setting boundaries that repel bad-fit clients, saving your team countless hours.</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Target className="w-5 h-5 text-orange-500" /> Why Buy From You
                    </h4>
                    <p className="text-gray-600 text-sm">Distilling your unique mechanism into an undeniable value proposition.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 02 */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border border-gray-100 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 stagger-card relative">
              <div className="absolute top-0 right-0 bg-[#074f5c] text-white text-6xl font-black p-8 rounded-bl-3xl opacity-10">02</div>
              <div className="p-10 md:p-14">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center text-[#074f5c]">
                    <MessageSquare className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">Brand Messaging</h3>
                    <p className="text-orange-500 font-semibold tracking-wide text-sm uppercase mt-1">The Translation Layer</p>
                  </div>
                </div>
                <p className="text-xl text-gray-600 mb-10 max-w-4xl leading-relaxed">
                  Positioning is what's true. Messaging is how you say it. Transforming positioning into a verbal identity that resonates instantly with your audience's deepest needs.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3">Messaging Hierarchy Map</h4>
                    <p className="text-gray-600 text-sm">A structured architecture of what to say, when to say it, and in what order to maximize comprehension.</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3">Elevator Pitch Engineering</h4>
                    <p className="text-gray-600 text-sm">Crafting concise, powerful statements that explain your value before prospects lose interest.</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3">Brand Playbook</h4>
                    <p className="text-gray-600 text-sm">Your definitive guide for voice, tone, and key phrases to ensure consistency across all channels.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 03 */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border border-gray-100 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 stagger-card relative">
              <div className="absolute top-0 right-0 bg-[#074f5c] text-white text-6xl font-black p-8 rounded-bl-3xl opacity-10">03</div>
              <div className="p-10 md:p-14">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center text-[#074f5c]">
                    <PenTool className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">Copywriting</h3>
                    <p className="text-orange-500 font-semibold tracking-wide text-sm uppercase mt-1">The Execution Layer</p>
                  </div>
                </div>
                <p className="text-xl text-gray-600 mb-10 max-w-4xl leading-relaxed">
                  The final execution layer. We write high-intent copy that guides users toward action with surgical precision. This is where theory becomes revenue.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3">Landing Page Optimization</h4>
                    <p className="text-gray-600 text-sm">Long-form sales copy designed specifically to convert cold traffic into qualified leads.</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3">Direct Response Campaigns</h4>
                    <p className="text-gray-600 text-sm">Email sequences and ad copy that compel readers to take immediate action.</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3">Micro-copy & CTAs</h4>
                    <p className="text-gray-600 text-sm">The crucial small words on buttons and forms that drastically reduce friction and abandon rates.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design & Build Section */}
      <section className="py-24 px-6 md:px-12 bg-[#074f5c] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal-700/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white font-bold text-sm tracking-widest uppercase mb-6 reveal-up border border-white/20 backdrop-blur-sm">
              If You Need It
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 reveal-up">
              Design & Build
            </h2>
            <p className="text-xl text-teal-100 max-w-2xl reveal-up">
              Once the communication stack is solid, we can bring it to life visually and technically. We don't design until we know exactly what we're saying.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 stagger-container">
            <div className="bg-[#053d48] rounded-3xl p-10 border border-teal-700 hover:border-teal-500 transition-all duration-300 stagger-card flex flex-col h-full">
              <div className="w-14 h-14 rounded-full bg-teal-800/50 flex items-center justify-center mb-8 border border-teal-600/30">
                <Layout className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Conversion-Focused Web Design</h3>
              <p className="text-teal-100/80 mb-8 flex-grow">
                Aesthetics that serve the message, not distract from it. We design intuitive, high-contrast, beautiful interfaces that subtly guide the eye toward conversion points.
              </p>
              <button onClick={onOpenConsultation} className="text-orange-400 font-semibold flex items-center gap-2 hover:text-orange-300 transition-colors w-fit group">
                Discuss Your Design <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="bg-[#053d48] rounded-3xl p-10 border border-teal-700 hover:border-teal-500 transition-all duration-300 stagger-card flex flex-col h-full">
              <div className="w-14 h-14 rounded-full bg-teal-800/50 flex items-center justify-center mb-8 border border-teal-600/30">
                <Code className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Webflow / Clean Web Development</h3>
              <p className="text-teal-100/80 mb-8 flex-grow">
                Lightning-fast, accessible, and responsive development primarily using Webflow or React ecosystems. Built for scale, ease of management, and SEO dominance.
              </p>
              <button onClick={onOpenConsultation} className="text-orange-400 font-semibold flex items-center gap-2 hover:text-orange-300 transition-colors w-fit group">
                Discuss Your Build <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-24 px-6 md:px-12 bg-[#faf9f6]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 font-bold text-sm tracking-widest uppercase mb-6 reveal-up border border-orange-200">
              Applications
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 reveal-up">
              One Message. Applied To Every Touchpoint.
            </h2>
            <p className="text-xl text-gray-600 reveal-up">
              A solid foundation means you never start from scratch again. Here's how our process transforms your current channels.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-lg border border-gray-200 reveal-up">
            <table className="w-full min-w-full text-left border-collapse bg-white table-auto">
              <thead>
                <tr>
                  <th className="py-6 px-4 sm:px-6 bg-gray-50 border-b border-gray-200 text-gray-900 font-bold text-lg w-1/4">Touchpoint</th>
                  <th className="py-6 px-4 sm:px-6 bg-gray-50 border-b border-gray-200 text-gray-500 font-semibold w-3/8 text-center bg-gray-100/50">The Old Way</th>
                  <th className="py-6 px-4 sm:px-6 bg-[#074f5c] border-b border-[#074f5c] text-white font-bold w-3/8 text-center rounded-tr-2xl">The Aligned Flow Way</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {APPLICATION_CHANNELS.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-5 px-4 sm:px-6 font-semibold text-gray-900 border-r border-gray-100 break-words">{item.channel}</td>
                    <td className="py-5 px-4 sm:px-6 text-gray-500 border-r border-gray-100 text-center break-words">{item.oldWay}</td>
                    <td className="py-5 px-4 sm:px-6 text-[#074f5c] font-medium bg-teal-50/30 text-center break-words">{item.newWay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 md:px-12 bg-[#1a1a1a] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 reveal-up">
            Already know what you need?
          </h2>
          <p className="text-xl text-gray-400 mb-12 reveal-up">
            Let's discuss how we can engineer your digital presence to start working for you.
          </p>
          <div className="reveal-up">
            <button 
              onClick={onOpenConsultation}
              className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/30"
            >
              Book Free Strategy Call
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
