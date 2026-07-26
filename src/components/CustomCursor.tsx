import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Hide default cursor on desktop when active
    const isDesktop = window.innerWidth >= 768;
    if (!isDesktop) return;

    document.body.classList.add('custom-cursor-active');

    const onMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;

      // Dot - instant position
      gsap.to(dot, {
        x,
        y,
        duration: 0.1,
        ease: 'power2.out',
      });

      // Ring - smooth lag effect
      gsap.to(ring, {
        x,
        y,
        duration: 0.45,
        ease: 'power2.out',
      });
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.8, duration: 0.15 });
    };

    const onMouseUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Attach hover effects to buttons and links
    const handleMouseEnter = () => {
      gsap.to(ring, {
        scale: 2.2,
        borderColor: '#FF7F50',
        backgroundColor: 'rgba(255, 127, 80, 0.1)',
        duration: 0.25,
      });
      gsap.to(dot, {
        backgroundColor: '#e05c28',
        scale: 1.5,
        duration: 0.2,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(ring, {
        scale: 1,
        borderColor: '#0A6B7C',
        backgroundColor: 'transparent',
        duration: 0.25,
      });
      gsap.to(dot, {
        backgroundColor: '#FF7F50',
        scale: 1,
        duration: 0.2,
      });
    };

    const interactiveElements = document.querySelectorAll('a, button, input, .cta-magnetic, [role="button"]');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.body.classList.remove('custom-cursor-active');
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div className="hidden md:block pointer-events-none">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
};
