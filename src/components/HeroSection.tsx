import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Play,
  TrendingUp,
  Zap,
  Smartphone,
  ArrowDownRight,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from './MagneticButton';
import { LottieTagIcon } from './LottieTagIcon';
import heroAnalyticsImg from '../assets/images/hero_web_showcase_1784799402896.jpg';
import heroFunnelImg from '../assets/images/hero_funnel_graphic.png';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onOpenVSL: () => void;
  motionSpeed?: number;
  theme?: string;
  tiltEnabled?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onOpenVSL,
  motionSpeed = 1,
}) => {
  const wrapperRef       = useRef<HTMLDivElement>(null);
  const contentLayerRef  = useRef<HTMLDivElement>(null);
  const splitLeftRef     = useRef<HTMLDivElement>(null);
  const splitRightRef    = useRef<HTMLDivElement>(null);
  const glowLineRef      = useRef<HTMLDivElement>(null);
  const imageOverlayRef  = useRef<HTMLDivElement>(null);
  const rightShowcaseRef = useRef<HTMLDivElement>(null);
  const badgeRef         = useRef<HTMLDivElement>(null);
  const tagTextRef       = useRef<HTMLSpanElement>(null);
  const headlineRef      = useRef<HTMLHeadingElement>(null);
  const subtextLine1Ref  = useRef<HTMLParagraphElement>(null);
  const subtextLine2Ref  = useRef<HTMLParagraphElement>(null);
  const leadsCountRef    = useRef<HTMLSpanElement>(null);
  const bounceCountRef   = useRef<HTMLSpanElement>(null);
  const mobileCountRef   = useRef<HTMLSpanElement>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [hoveredBadge, setHoveredBadge] = useState<number | null>(null);

  const runAnimation = () => {
    const overlay   = imageOverlayRef.current;
    const leftHalf  = splitLeftRef.current;
    const rightHalf = splitRightRef.current;
    const glow      = glowLineRef.current;
    const content   = contentLayerRef.current;

    if (!overlay || !leftHalf || !rightHalf || !glow || !content) return;

    // ── Reset everything before playing ──────────────────────────────────
    gsap.killTweensOf([overlay, leftHalf, rightHalf, glow, content]);

    gsap.set(overlay,   { display: 'flex', opacity: 0, scale: 1, x: 0, y: 0 });
    gsap.set(leftHalf,  { x: '0%', opacity: 1 });
    gsap.set(rightHalf, { x: '0%', opacity: 1 });
    gsap.set(glow,      { height: '0%', opacity: 0, width: '3px' });
    gsap.set(content,   { opacity: 0, y: 20 });

    const tl = gsap.timeline();
    tlRef.current = tl;

    // ── STEP 1: Image appears (fade in) ──────────────────────────────────
    tl.fromTo(overlay,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );

    // ── STEP 2: Short hold with gentle vertical float (~1.2s) ─────────────
    tl.to(overlay, {
      y: -12,
      duration: 1.2,
      ease: 'sine.inOut',
    });

    // ── STEP 3: Glow line flashes at center ──────────────────────────────
    tl.fromTo(glow,
      { height: '0%', opacity: 0 },
      { height: '90%', opacity: 1, duration: 0.25, ease: 'power2.in' }
    );

    // ── STEP 4: Split left & right simultaneously ─────────────────────────
    tl.to(leftHalf,  { x: '-110%', opacity: 0, duration: 0.75, ease: 'power3.inOut' }, 'split');
    tl.to(rightHalf, { x:  '110%', opacity: 0, duration: 0.75, ease: 'power3.inOut' }, 'split');
    tl.to(glow, { height: '100%', opacity: 0, width: '80vw', duration: 0.5 }, 'split+=0.1');

    // ── STEP 5: Hide overlay ──────────────────────────────────────────────
    tl.set(overlay, { display: 'none' });

    // ── STEP 6: Content fades in ──────────────────────────────────────────
    tl.to(content, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.2');

    // ── STEP 7: Tag text char-by-char ────────────────────────────────────
    tl.add(() => {
      const tagEl = tagTextRef.current;
      if (!tagEl) return;
      const raw = 'Marketing | CRO (Conversion Rate Optimization)';
      tagEl.innerHTML = '';
      const spans: HTMLSpanElement[] = [];
      raw.split('').forEach((ch) => {
        const s = document.createElement('span');
        s.textContent = ch === ' ' ? '\u00A0' : ch;
        s.style.display = 'inline-block';
        s.style.opacity = '0';
        s.style.transform = 'translateY(10px)';
        tagEl.appendChild(s);
        spans.push(s);
      });
      gsap.to(spans, {
        opacity: 1,
        y: 0,
        duration: 0.28,
        stagger: 0.012,
        ease: 'power2.out',
      });
    }, '-=0.3');

    // ── STEP 8: Underline sweep ───────────────────────────────────────────
    tl.add(() => {
      const ul = badgeRef.current?.querySelector('.tag-underline') as HTMLElement | null;
      if (ul) {
        gsap.fromTo(ul,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.5, ease: 'power3.inOut' }
        );
      }
    }, '-=0.2');

    // ── STEP 9: Headline words ────────────────────────────────────────────
    tl.add(() => {
      const words = headlineRef.current?.querySelectorAll('.hero-word');
      if (!words || !words.length) return;
      gsap.fromTo(words,
        { opacity: 0, y: 22 },
        {
          opacity: 1, y: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: 'power2.out',
        }
      );
    }, '-=0.15');

    // ── STEP 10: Subtext lines ────────────────────────────────────────────
    tl.add(() => {
      const l1 = subtextLine1Ref.current;
      const l2 = subtextLine2Ref.current;
      if (l1) gsap.fromTo(l1, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
      if (l2) gsap.fromTo(l2, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', delay: 0.12 });
    }, '-=0.1');

    // ── STEP 11: Count up numbers ─────────────────────────────────────────
    tl.add(() => {
      [
        { ref: leadsCountRef,  end: 30, suffix: '%' },
        { ref: bounceCountRef, end: 38, suffix: '%', delay: 0.1 },
        { ref: mobileCountRef, end: 28, suffix: '%', delay: 0.2 },
      ].forEach(({ ref, end, suffix, delay = 0 }) => {
        if (!ref.current) return;
        const el = ref.current;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.4,
          ease: 'power2.out',
          delay,
          onUpdate() { el.textContent = Math.round(obj.val) + suffix; },
        });
      });
    }, '-=0.05');
  };

  useEffect(() => {
    // Wait one frame so all refs are mounted
    const id = requestAnimationFrame(() => {
      runAnimation();

      // Continuous gentle vertical float for the right showcase video card
      if (rightShowcaseRef.current) {
        gsap.to(rightShowcaseRef.current, {
          y: -14,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Replay when scrolling back to top
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top+=80',
        onEnterBack: () => runAnimation(),
      });
    });

    return () => {
      cancelAnimationFrame(id);
      tlRef.current?.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [motionSpeed]);

  const headlineWords = [
    { text: 'Generate', highlight: false },
    { text: 'More',     highlight: false },
    { text: 'Sales',    highlight: true  },
    { text: 'Calls',    highlight: true  },
    { text: 'From',     highlight: false },
    { text: 'The',      highlight: false },
    { text: 'Traffic',  highlight: false },
    { text: 'You',      highlight: false },
    { text: 'Already',  highlight: true  },
    { text: 'Have',     highlight: false },
  ];

  return (
    <div ref={wrapperRef} className="hero-split-wrapper">
      <div className="hero-split-container bg-[#ECEAE1]">

        {/* Background glows */}
        <div className="absolute top-0 right-1/4 w-[32rem] h-[32rem] bg-[#0A6B7C]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#FF7F50]/10 rounded-full blur-3xl pointer-events-none" />

        {/* ═══ LAYER 1 — Hero Content ═══ */}
        <div ref={contentLayerRef} className="hero-content-layer">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

              {/* Left Column */}
              <div className="lg:col-span-7 flex flex-col items-start space-y-6">

                {/* Badge */}
                <div ref={badgeRef} className="relative cursor-default select-none py-1">
                  <div className="flex items-center gap-3">
                    <LottieTagIcon className="w-8 h-8 sm:w-9 sm:h-9" />
                    <span
                      ref={tagTextRef}
                      className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#0A6B7C]"
                    >
                      Marketing | CRO (Conversion Rate Optimization)
                    </span>
                  </div>
                  <div className="tag-underline mt-1.5 h-[2px] w-full bg-gradient-to-r from-[#0A6B7C] via-[#FF7F50] to-transparent rounded-full" />
                </div>

                {/* Headline */}
                <div className="space-y-3">
                  <h1
                    ref={headlineRef}
                    className="hero-headline font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.07] tracking-tight flex flex-wrap gap-x-3 gap-y-2"
                    style={{ perspective: '600px' }}
                  >
                    {headlineWords.map((item, idx) => {
                      const isTeal   = item.text === 'Already';
                      const isOrange = item.highlight && !isTeal;
                      return (
                        <span
                          key={idx}
                          className="hero-word inline-block"
                          style={
                            isTeal
                              ? {
                                  backgroundImage: 'linear-gradient(135deg, #0A6B7C 0%, #0d8fa3 55%, #FF7F50 100%)',
                                  WebkitBackgroundClip: 'text',
                                  WebkitTextFillColor: 'transparent',
                                  backgroundClip: 'text',
                                }
                              : { color: isOrange ? '#e05c28' : '#1a1a1a' }
                          }
                        >
                          {item.text}
                        </span>
                      );
                    })}
                  </h1>
                  <div className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#FF7F50] to-[#e05c28]" />
                </div>

                {/* Subtext */}
                <div className="relative max-w-xl py-1 space-y-2">
                  <p ref={subtextLine1Ref} className="text-base sm:text-lg font-bold text-[#1a1a1a] leading-snug">
                    Optimize conversion rate. Start with your website because{' '}
                    <span className="text-[#FF7F50] font-extrabold">you&apos;re already paying</span>{' '}
                    to get the traffic there.
                  </p>
                  <p ref={subtextLine2Ref} className="text-[15px] sm:text-base text-[#444] font-medium leading-relaxed">
                    So, why waste THAT money + lose business revenue?
                  </p>
                </div>

                {/* Stats badges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
                  {/* Card 1 */}
                  <div
                    onMouseEnter={() => setHoveredBadge(1)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    className={`group relative flex items-center gap-3 p-4 rounded-2xl border cursor-pointer overflow-hidden transition-all duration-300 ${hoveredBadge === 1 ? '-translate-y-1 shadow-lg' : 'shadow-sm'}`}
                    style={{ background: hoveredBadge === 1 ? 'rgba(10,107,124,0.07)' : 'rgba(255,255,255,0.92)', borderColor: hoveredBadge === 1 ? 'rgba(10,107,124,0.45)' : 'rgba(10,107,124,0.12)' }}
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl bg-gradient-to-b from-[#0A6B7C] to-[#074f5c]" />
                    <div className="shrink-0 p-2.5 rounded-xl bg-[#0A6B7C]/10 text-[#0A6B7C] group-hover:bg-[#0A6B7C] group-hover:text-white transition-colors duration-300">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <span ref={leadsCountRef} className="text-2xl font-black text-[#e05c28] leading-none">30%</span>
                        <span className="text-xs font-bold text-[#1a1a1a]">More leads</span>
                      </div>
                      <div className="text-[10px] text-[#777] font-medium mt-0.5">Verified conversion lift</div>
                      <div className="mt-2 h-1 rounded-full bg-[#0A6B7C]/10 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: hoveredBadge === 1 ? '100%' : '30%', background: 'linear-gradient(to right,#0A6B7C,#FF7F50)' }} />
                      </div>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div
                    onMouseEnter={() => setHoveredBadge(2)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    className={`group relative flex items-center gap-3 p-4 rounded-2xl border cursor-pointer overflow-hidden transition-all duration-300 ${hoveredBadge === 2 ? '-translate-y-1 shadow-lg' : 'shadow-sm'}`}
                    style={{ background: hoveredBadge === 2 ? 'rgba(224,92,40,0.07)' : 'rgba(255,255,255,0.92)', borderColor: hoveredBadge === 2 ? 'rgba(224,92,40,0.45)' : 'rgba(224,92,40,0.12)' }}
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl bg-gradient-to-b from-[#FF7F50] to-[#e05c28]" />
                    <div className="shrink-0 p-2.5 rounded-xl bg-[#e05c28]/10 text-[#e05c28] group-hover:bg-[#e05c28] group-hover:text-white transition-colors duration-300">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black text-[#e05c28] leading-none">&lt;2s</span>
                        <span className="text-xs font-bold text-[#1a1a1a]">Avg Load Time</span>
                      </div>
                      <div className="text-[10px] text-[#777] font-medium mt-0.5">100/100 Lighthouse speed</div>
                      <div className="mt-2 h-1 rounded-full bg-[#e05c28]/10 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: hoveredBadge === 2 ? '100%' : '92%', background: 'linear-gradient(to right,#FF7F50,#e05c28)' }} />
                      </div>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div
                    onMouseEnter={() => setHoveredBadge(3)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    className={`group relative flex items-center gap-3 p-4 rounded-2xl border cursor-pointer overflow-hidden transition-all duration-300 ${hoveredBadge === 3 ? '-translate-y-1 shadow-lg' : 'shadow-sm'}`}
                    style={{ background: hoveredBadge === 3 ? 'rgba(10,107,124,0.07)' : 'rgba(255,255,255,0.92)', borderColor: hoveredBadge === 3 ? 'rgba(10,107,124,0.45)' : 'rgba(10,107,124,0.12)' }}
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl bg-gradient-to-b from-[#0A6B7C] to-[#074f5c]" />
                    <div className="shrink-0 p-2.5 rounded-xl bg-[#0A6B7C]/10 text-[#0A6B7C] group-hover:bg-[#0A6B7C] group-hover:text-white transition-colors duration-300">
                      <ArrowDownRight className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <span ref={bounceCountRef} className="text-2xl font-black text-[#0A6B7C] leading-none">38%</span>
                        <span className="text-xs font-bold text-[#1a1a1a]">Bounce Rate Reduced</span>
                      </div>
                      <div className="text-[10px] text-[#777] font-medium mt-0.5">Engaging motion flow</div>
                      <div className="mt-2 h-1 rounded-full bg-[#0A6B7C]/10 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: hoveredBadge === 3 ? '100%' : '38%', background: 'linear-gradient(to right,#0A6B7C,#FF7F50)' }} />
                      </div>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div
                    onMouseEnter={() => setHoveredBadge(4)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    className={`group relative flex items-center gap-3 p-4 rounded-2xl border cursor-pointer overflow-hidden transition-all duration-300 ${hoveredBadge === 4 ? '-translate-y-1 shadow-lg' : 'shadow-sm'}`}
                    style={{ background: hoveredBadge === 4 ? 'rgba(224,92,40,0.07)' : 'rgba(255,255,255,0.92)', borderColor: hoveredBadge === 4 ? 'rgba(224,92,40,0.45)' : 'rgba(224,92,40,0.12)' }}
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl bg-gradient-to-b from-[#FF7F50] to-[#e05c28]" />
                    <div className="shrink-0 p-2.5 rounded-xl bg-[#e05c28]/10 text-[#e05c28] group-hover:bg-[#e05c28] group-hover:text-white transition-colors duration-300">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <span ref={mobileCountRef} className="text-2xl font-black text-[#e05c28] leading-none">28%</span>
                        <span className="text-xs font-bold text-[#1a1a1a]">Mobile Engagement Boost</span>
                      </div>
                      <div className="text-[10px] text-[#777] font-medium mt-0.5">Responsive UX design</div>
                      <div className="mt-2 h-1 rounded-full bg-[#e05c28]/10 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: hoveredBadge === 4 ? '100%' : '28%', background: 'linear-gradient(to right,#FF7F50,#e05c28)' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-2 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <MagneticButton
                      onClick={onOpenConsultation}
                      className="cta-primary glow-orange flex items-center gap-2 active:scale-95 shadow-xl text-base px-8 py-4 transition-all duration-300 hover:scale-[1.03]"
                    >
                      <span>Free Consultation</span>
                      <ArrowUpRight className="w-5 h-5" />
                    </MagneticButton>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2.5">
                      {[
                        { initials: 'AK', color: '#0A6B7C' },
                        { initials: 'MR', color: '#e05c28' },
                        { initials: 'SL', color: '#074f5c' },
                        { initials: 'JD', color: '#FF7F50' },
                      ].map((av, i) => (
                        <div key={i} className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white text-[9px] font-black shadow-sm" style={{ background: av.color }}>
                          {av.initials}
                        </div>
                      ))}
                    </div>
                    <p className="text-[12px] text-[#666] font-medium">
                      <span className="text-[#1a1a1a] font-black">100+</span> businesses ·{' '}
                      <span className="text-amber-500">★★★★★</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
                <div ref={rightShowcaseRef} className="relative w-full max-w-md">
                  <div
                    className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-2xl"
                    onClick={onOpenVSL}
                    role="button"
                    title="Watch Video Breakdown"
                    style={{ filter: 'drop-shadow(0 20px 50px rgba(10,107,124,0.35)) drop-shadow(0 10px 20px rgba(255,127,80,0.20))' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-20 group-hover:from-black/70 transition-all duration-300 pointer-events-none" />
                    <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
                      <div className="relative flex items-center justify-center">
                        <div className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FF7F50]/30 animate-ping" />
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#FF7F50] to-[#e05c28] text-white flex items-center justify-center shadow-2xl shadow-orange-500/50 border-2 border-white/50 group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-white text-white drop-shadow-md" />
                        </div>
                      </div>
                    </div>
                    <img
                      src={heroAnalyticsImg}
                      alt="Conversion Rate Analytics Showcase"
                      className="w-full h-auto block object-contain rounded-2xl relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ═══ LAYER 2 — Funnel overlay ═══ */}
        <div ref={imageOverlayRef} className="hero-image-overlay">
          <div ref={glowLineRef} className="hero-split-glow" />
          <div ref={splitLeftRef} className="hero-split-half hero-split-left">
            <img src={heroFunnelImg} alt="" aria-hidden="true" />
          </div>
          <div ref={splitRightRef} className="hero-split-half hero-split-right">
            <img src={heroFunnelImg} alt="" aria-hidden="true" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
