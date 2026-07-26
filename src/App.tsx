import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PageView } from './types';
import { PROOFS } from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { ProofCard } from './components/ProofCard';
import { DiscoverySection } from './components/DiscoverySection';
import { SolutionSection } from './components/SolutionSection';
import { BuildSupportSection } from './components/BuildSupportSection';
import { ServicesView } from './components/ServicesView';
import { FAQView } from './components/FAQView';
import { VSLModal } from './components/VSLModal';
import { TermsModal } from './components/TermsModal';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { MagneticButton } from './components/MagneticButton';
import { ArrowUpRight } from 'lucide-react';


export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [vslModalOpen, setVslModalOpen] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  // Motion Animation Playground State
  const [motionSpeed, setMotionSpeed] = useState<number>(1);
  const [theme, setTheme] = useState<string>('teal-orange');
  const [tiltEnabled, setTiltEnabled] = useState<boolean>(true);

  const mainContainerRef = useRef<HTMLDivElement>(null);

  // Scroll to top on page change & trigger GSAP animation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (mainContainerRef.current) {
      gsap.fromTo(
        mainContainerRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5 / motionSpeed, ease: 'power2.out' }
      );
    }
  }, [currentPage, motionSpeed]);

  const handleOpenConsultation = () => {
    setConsultationModalOpen(true);
  };

  // Screen Burst Celebration Animation
  const triggerParticleBurst = () => {
    const burstCount = 28;
    const colors = ['#FF7F50', '#0A6B7C', '#e05c28', '#00FFCC', '#FF007F'];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < burstCount; i++) {
      const el = document.createElement('div');
      el.style.position = 'fixed';
      el.style.left = `${centerX}px`;
      el.style.top = `${centerY}px`;
      el.style.width = `${Math.random() * 12 + 6}px`;
      el.style.height = `${Math.random() * 12 + 6}px`;
      el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = Math.random() > 0.5 ? '50%' : '3px';
      el.style.pointerEvents = 'none';
      el.style.zIndex = '99999';
      document.body.appendChild(el);

      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 280 + 100;
      const targetX = centerX + Math.cos(angle) * distance;
      const targetY = centerY + Math.sin(angle) * distance;

      gsap.to(el, {
        x: targetX - centerX,
        y: targetY - centerY,
        opacity: 0,
        rotation: Math.random() * 720,
        scale: Math.random() * 1.5 + 0.5,
        duration: (Math.random() * 0.8 + 0.6) / motionSpeed,
        ease: 'power3.out',
        onComplete: () => {
          if (el.parentNode) el.parentNode.removeChild(el);
        },
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#ECEAE1] text-[#444444] flex flex-col font-sans selection:bg-[#FF7F50] selection:text-white">
      {/* Brand Preloader */}
      <Preloader />

      {/* Smooth Interactive Custom Cursor (Dot + Lagging Ring) */}
      <CustomCursor />

      {/* Sticky Header */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Main Page Content */}
      <main ref={mainContainerRef} className="flex-1">
        {currentPage === 'home' && (
          <div className="space-y-0">
            {/* SECTION 1: HERO (Cream Background with Motion Playground) */}
            <div id="hero">
              <HeroSection
                onOpenConsultation={handleOpenConsultation}
                onOpenVSL={() => setVslModalOpen(true)}
                motionSpeed={motionSpeed}
                theme={theme}
                tiltEnabled={tiltEnabled}
              />
            </div>

            {/* SECTION 2: PROBLEM (Deep Teal Background / Dark) */}
            <ProblemSection />

            {/* SECTION 3: PROOF 1 (Near Black / Dramatic) */}
            <section className="py-16 bg-[#1a1a1a] border-b border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ProofCard proof={PROOFS.proof1} variant="dark" />
              </div>
            </section>

            {/* SECTION 4: DISCOVERY (Cream Background, Steps 01 to 04) */}
            <DiscoverySection onOpenConsultation={handleOpenConsultation} />

            {/* SECTION 5: PROOF 2 (Deep Teal / Dark) */}
            <section className="py-16 bg-[#074f5c] border-b border-[#0A6B7C]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ProofCard proof={PROOFS.proof2} variant="teal" />
              </div>
            </section>

            {/* SECTION 6: SOLUTION (Cream Background, Steps 05 to 07) */}
            <SolutionSection />

            {/* BUILD & SUPPORT (Steps 08 & 09) */}
            <BuildSupportSection onOpenConsultation={handleOpenConsultation} />

            {/* PROOF 3 (Near Black / Dramatic) */}
            <section className="py-16 bg-[#1a1a1a] border-b border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ProofCard proof={PROOFS.proof3} variant="dark" />
              </div>
            </section>

            {/* SECTION 7: FINAL CTA SECTION (Near Black -> Orange Gradient Edge) */}
            <section className="py-20 sm:py-28 bg-[#1a1a1a] text-white relative overflow-hidden border-b border-[#FF7F50]/30">
              {/* Orange Gradient Edge glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1a1a] via-[#074f5c] to-[#FF7F50]/20 pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0A6B7C] via-[#FF7F50] to-[#e05c28]" />

              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
                <span className="px-4 py-1.5 rounded-full bg-[#FF7F50]/20 text-[#FF7F50] border border-[#FF7F50]/40 text-xs font-extrabold uppercase tracking-widest inline-block">
                  DECISION MOMENT
                </span>

                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Still reading? Good. That tells us something.
                </h2>

                <p className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
                  If anything on this page resonated, let's have a conversation. No pitch. Just total clarity on what's possible for your conversion numbers.
                </p>

                <div className="pt-4 flex justify-center">
                  <MagneticButton
                    onClick={handleOpenConsultation}
                    className="cta-primary glow-orange flex items-center gap-2 active:scale-95"
                  >
                    <span>Free Consultation</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </MagneticButton>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentPage === 'services' && (
          <ServicesView onOpenConsultation={handleOpenConsultation} />
        )}

        {currentPage === 'faq' && (
          <FAQView
            onOpenConsultation={handleOpenConsultation}
            setCurrentPage={setCurrentPage}
          />
        )}
      </main>

      {/* Footer Component (Near Black Background) */}
      <Footer
        setCurrentPage={setCurrentPage}
        onOpenTerms={() => setTermsModalOpen(true)}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Interactive VSL Presentation Modal */}
      <VSLModal
        isOpen={vslModalOpen}
        onClose={() => setVslModalOpen(false)}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Plain Legal Terms & Conditions Modal */}
      <TermsModal
        isOpen={termsModalOpen}
        onClose={() => setTermsModalOpen(false)}
      />

      {/* Consultation Booking & Diagnostic Modal */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
      />
    </div>
  );
}
