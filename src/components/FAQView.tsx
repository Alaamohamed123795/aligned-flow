import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Search, Phone, Mail, MessageSquare, Calendar, HelpCircle, ArrowRight } from 'lucide-react';
import { FAQS, SITE_INFO } from '../data/content';
import { PageView } from '../types';
import { useScrollTextAnim } from '../hooks/useScrollTextAnim';

gsap.registerPlugin(ScrollTrigger);

interface FAQViewProps {
  onOpenConsultation: () => void;
  setCurrentPage: (page: PageView) => void;
}

// Individual FAQ item component with GSAP animation
function FAQItem({ faq, isOpen, onClick }: { key?: React.Key; faq: typeof FAQS[0]; isOpen: boolean; onClick: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    
    if (isOpen) {
      gsap.to(contentRef.current, { 
        height: 'auto', 
        duration: 0.4, 
        ease: 'power3.out', 
        opacity: 1 
      });
    } else {
      gsap.to(contentRef.current, { 
        height: 0, 
        duration: 0.3, 
        ease: 'power2.in', 
        opacity: 0 
      });
    }
  }, [isOpen]);
  
  return (
    <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgb(0,0,0,0.02)] border border-gray-100 mb-4 overflow-hidden reveal-up transition-shadow hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      <button 
        onClick={onClick}
        className="w-full px-6 md:px-8 py-6 text-left flex justify-between items-center bg-white hover:bg-gray-50/50 transition-colors group"
      >
        <span className="font-bold text-lg md:text-xl text-gray-900 pr-8 leading-snug group-hover:text-[#074f5c] transition-colors">{faq.question}</span>
        <ChevronDown className={`w-6 h-6 text-[#074f5c] flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <div ref={contentRef} className="h-0 opacity-0 overflow-hidden bg-gray-50/30">
        <div className="px-6 md:px-8 pb-8 pt-2 text-gray-600 leading-relaxed text-lg border-t border-gray-100/50 mt-2">
          {faq.answer}
        </div>
      </div>
    </div>
  );
}

export function FAQView({ onOpenConsultation, setCurrentPage }: FAQViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

  useScrollTextAnim(containerRef);

  const filteredFAQs = FAQS.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-up').forEach((elem: any) => {
        gsap.fromTo(elem,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: elem,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
      
      gsap.fromTo('.sticky-sidebar', 
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.3,
          ease: 'power3.out'
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#faf9f6]">
      {/* Hero Section */}
      <section className="bg-[#074f5c] text-white pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0,transparent_100%)] bg-[length:24px_24px]"></div>
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-bold tracking-widest uppercase mb-8 reveal-up backdrop-blur-sm">
            FAQ
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight reveal-up">
            Got Questions? <span className="text-orange-400">Good.</span>
          </h1>
          <p className="text-xl md:text-2xl text-teal-100 max-w-3xl mx-auto font-light leading-relaxed reveal-up">
            We Can Answer. Understanding the intersection of psychology and precision engineering is the first step to your growth.
          </p>
        </div>
      </section>

      {/* Main FAQ Content & Sidebar */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column - FAQs & Search */}
          <div className="lg:col-span-8">
            {/* Search Bar */}
            <div className="relative mb-12 reveal-up">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <input 
                type="text"
                placeholder="Search questions or keywords..."
                className="w-full pl-16 pr-6 py-5 bg-white rounded-2xl border border-gray-200 shadow-[0_4px_20px_rgb(0,0,0,0.03)] text-lg text-gray-900 focus:outline-none focus:border-[#074f5c] focus:ring-2 focus:ring-[#074f5c]/20 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* FAQ List */}
            <div className="min-h-[500px]">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => (
                  <FAQItem 
                    key={index} 
                    faq={faq} 
                    isOpen={openIndex === index}
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  />
                ))
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                  <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No results found</h3>
                  <p className="text-gray-500">We couldn't find any FAQs matching "{searchQuery}".</p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="mt-6 text-[#074f5c] font-semibold hover:underline"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Sticky Sidebar */}
          <div className="lg:col-span-4 sticky top-32 sticky-sidebar space-y-6">
            {/* Consultation Card */}
            <div className="bg-[#074f5c] rounded-3xl p-8 text-white shadow-xl shadow-teal-900/10">
              <h3 className="text-2xl font-bold mb-3">Still unsure?</h3>
              <p className="text-teal-100 mb-8 leading-relaxed">
                Every business is unique. Let's discuss your specific situation and see if we're the right fit to help you grow.
              </p>
              <button 
                onClick={onOpenConsultation}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-orange-500/20"
              >
                <Calendar className="w-5 h-5" />
                Book Consultation
              </button>
            </div>

            {/* Contact Card */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Other ways to reach us</h3>
              
              <div className="space-y-4">
                <a href={`mailto:${SITE_INFO.email}`} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
                  <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-[#074f5c] group-hover:bg-[#074f5c] group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Email Us</p>
                    <p className="font-semibold text-gray-900">{SITE_INFO.email}</p>
                  </div>
                </a>
                
                <a href={`tel:${SITE_INFO.phone}`} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
                  <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-[#074f5c] group-hover:bg-[#074f5c] group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Call Us</p>
                    <p className="font-semibold text-gray-900">{SITE_INFO.phone}</p>
                  </div>
                </a>

                {SITE_INFO.whatsappUrl && (
                  <a href={SITE_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
                    <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-[#074f5c] group-hover:bg-green-500 group-hover:text-white transition-colors">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">WhatsApp</p>
                      <p className="font-semibold text-gray-900">{SITE_INFO.phoneFormatted}</p>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Final Bottom CTA */}
      <section className="py-24 bg-[#074f5c] border-t border-teal-800 text-center px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 reveal-up">Still have questions?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal-up">
            <a href={`mailto:${SITE_INFO.email}`} className="w-full sm:w-auto bg-white text-[#074f5c] px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" /> Email Us
            </a>
            <a href={`tel:${SITE_INFO.phone}`} className="w-full sm:w-auto bg-transparent border-2 border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
