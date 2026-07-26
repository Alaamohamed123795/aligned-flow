import { useEffect } from 'react';
import { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Driven Text Scale/Highlight animation hook.
 * Applies to all h1 (non-hero), h2, h3 inside the given container.
 * Also highlights any span with class `.scroll-hl`.
 */
export function useScrollTextAnim(containerRef: RefObject<HTMLElement | HTMLDivElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // ── Scale + Opacity scrub on all headings ───────────────────────────
      const headings = gsap.utils.toArray<HTMLElement>(
        'h1:not(.hero-headline), h2, h3',
        el
      );

      headings.forEach((heading) => {
        // Set initial state
        gsap.set(heading, { transformOrigin: 'left center', willChange: 'transform, opacity' });

        gsap.fromTo(
          heading,
          { scale: 0.87, opacity: 0.08 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top 92%',
              end: 'top 42%',
              scrub: 1.4,
            },
          }
        );
      });

      // ── Highlight sweep on .scroll-hl spans ────────────────────────────
      const highlights = gsap.utils.toArray<HTMLElement>('.scroll-hl', el);
      highlights.forEach((span) => {
        gsap.fromTo(
          span,
          { backgroundSize: '0% 38%' },
          {
            backgroundSize: '100% 38%',
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: span,
              start: 'top 82%',
              end: 'top 62%',
              scrub: 1,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);
}
