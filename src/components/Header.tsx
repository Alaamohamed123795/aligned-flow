import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MessageSquare, Menu, X, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageView } from '../types';
import { SITE_INFO } from '../data/content';
import { Logo } from './Logo';

gsap.registerPlugin(ScrollTrigger);

interface HeaderProps {
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  onOpenConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  setCurrentPage,
  onOpenConsultation,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLHeadingElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  // GSAP animation for Header initial load
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      if (logoRef.current && navRef.current && ctaRef.current) {
        gsap.from(logoRef.current, {
          x: -20,
          opacity: 0,
          duration: 0.6,
          delay: 0.2,
          ease: 'power2.out',
        });

        gsap.fromTo(
          navRef.current.children,
          { y: -10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.5,
            delay: 0.3,
            ease: 'power2.out',
            clearProps: 'all',
          }
        );

        gsap.from(ctaRef.current, {
          scale: 0.9,
          opacity: 0,
          duration: 0.5,
          delay: 0.5,
          ease: 'back.out(1.7)',
        });
      }
    }, headerRef);

    return () => ctx.revert();
  }, []);

  // GSAP ScrollTrigger to hide header when scrolling down, show with blur when scrolling up
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const showHeader = () => {
      gsap.to(header, {
        yPercent: 0,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const hideHeader = () => {
      gsap.to(header, {
        yPercent: -100,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const st = ScrollTrigger.create({
      start: 'top top',
      onUpdate: (self) => {
        const scrollY = self.scroll();
        const isScrollingDown = self.direction === 1;

        if (scrollY > 40) {
          setScrolled(true);
          if (isScrollingDown && scrollY > 120) {
            hideHeader();
          } else {
            showHeader();
          }
        } else {
          setScrolled(false);
          showHeader();
        }
      },
    });

    return () => st.kill();
  }, []);

  const navItems: { label: string; page: PageView; sectionId: string }[] = [
    { label: 'Home', page: 'home', sectionId: 'hero' },
    { label: 'Services', page: 'services', sectionId: 'services' },
    { label: 'FAQ', page: 'faq', sectionId: 'faq' },
  ];

  const handleNavClick = (item: { label: string; page: PageView; sectionId: string }) => {
    setMobileMenuOpen(false);
    if (currentPage === 'home') {
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    setCurrentPage(item.page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#ECEAE1]/85 backdrop-blur-md border-b border-[#0A6B7C]/15 shadow-sm py-3'
          : 'bg-[#ECEAE1] py-5 border-b border-[#0A6B7C]/0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <div
            ref={logoRef}
            onClick={() => handleNavClick(navItems[0])}
            className="cursor-pointer group"
          >
            <Logo variant="light" />
          </div>

          {/* Desktop Navigation Links */}
          <nav
            ref={navRef}
            className="hidden md:flex items-center space-x-1 bg-[#e6f4f7]/80 p-1.5 rounded-full border border-[#0A6B7C]/15"
          >
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0A6B7C] text-white shadow-sm'
                      : 'text-[#444444] hover:text-[#0A6B7C] hover:bg-[#ECEAE1]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop & Mobile Header Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Primary CTA Button (ALWAYS VISIBLE IN FRONT ON MOBILE AS REQUESTED) */}
            <button
              ref={ctaRef}
              onClick={onOpenConsultation}
              className="bg-[#e05c28] hover:bg-[#FF7F50] text-white px-4 sm:px-6 py-2.5 rounded-lg font-bold text-xs sm:text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-1.5 active:scale-95"
            >
              <span>Free Consultation</span>
              <ArrowUpRight className="w-4 h-4 hidden sm:inline-block" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-[#e6f4f7] text-[#0A6B7C] hover:bg-[#cad7d2] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 pb-6 border-t border-[#0A6B7C]/15 bg-[#ECEAE1] rounded-2xl shadow-xl px-4 animate-in slide-in-from-top duration-200">
            {/* Nav Pages */}
            <div className="flex flex-col space-y-2 mb-6">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item)}
                  className={`text-left px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                    currentPage === item.page
                      ? 'bg-[#0A6B7C] text-white'
                      : 'text-[#1a1a1a] hover:bg-[#e6f4f7]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* REQUIREMENT: Under the menu section include Call, WhatsApp, and Email icons/links */}
            <div className="pt-4 border-t border-[#0A6B7C]/15">
              <span className="text-xs uppercase tracking-wider font-bold text-[#777777] block mb-3">
                Direct Contact
              </span>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href="tel:+61478741223"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-[#0A6B7C]/15 text-[#0A6B7C] hover:bg-[#e6f4f7] transition-all text-xs font-bold gap-1.5 shadow-sm active:scale-95"
                >
                  <Phone className="w-5 h-5 text-[#e05c28]" />
                  <span>Call</span>
                </a>
                <a
                  href="https://wa.me/61478741223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-[#0A6B7C]/15 text-[#0A6B7C] hover:bg-[#e6f4f7] transition-all text-xs font-bold gap-1.5 shadow-sm active:scale-95"
                >
                  <MessageSquare className="w-5 h-5 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="mailto:contact@alignedflow.co"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-[#0A6B7C]/15 text-[#0A6B7C] hover:bg-[#e6f4f7] transition-all text-xs font-bold gap-1.5 shadow-sm active:scale-95"
                >
                  <Mail className="w-5 h-5 text-[#0A6B7C]" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
