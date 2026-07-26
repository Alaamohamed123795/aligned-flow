import React from 'react';
import { Mail, Phone, MessageSquare, Linkedin, Instagram, Facebook, Twitter, Youtube, ArrowUpRight } from 'lucide-react';
import { SITE_INFO } from '../data/content';
import { PageView } from '../types';
import { Logo } from './Logo';

interface FooterProps {
  setCurrentPage: (page: PageView) => void;
  onOpenTerms: () => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage, onOpenTerms, onOpenConsultation }) => {
  return (
    <footer className="bg-[#0f172a] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-6">
            <div
              className="cursor-pointer inline-flex items-center gap-3"
              onClick={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Logo variant="dark" />
            </div>
            <p className="text-sm text-gray-300 leading-relaxed max-w-md">
              Precision-engineered conversion architecture for technical service businesses. We build websites that actually sell, not just look nice.
            </p>
            <div className="space-y-3 text-sm text-gray-300">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-3 hover:text-[#FF7F50] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0A6B7C]" />
                {SITE_INFO.email}
              </a>
              <a
                href={`tel:${SITE_INFO.phone}`}
                className="flex items-center gap-3 hover:text-[#FF7F50] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#e05c28]" />
                {SITE_INFO.phoneFormatted}
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[#FF7F50] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                WhatsApp Chat
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-[#FF7F50] font-bold">Explore</p>
            <div className="space-y-2 text-sm text-gray-300">
              <button
                onClick={() => {
                  setCurrentPage('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="block text-left hover:text-white transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => {
                  setCurrentPage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="block text-left hover:text-white transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => {
                  setCurrentPage('faq');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="block text-left hover:text-white transition-colors"
              >
                FAQ
              </button>
              <button
                onClick={onOpenConsultation}
                className="block text-left text-[#e05c28] hover:text-[#FF7F50] transition-colors"
              >
                Free Consultation <ArrowUpRight className="inline h-3 w-3" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-[#FF7F50] font-bold">Legal</p>
            <div className="space-y-2 text-sm text-gray-300">
              <button onClick={onOpenTerms} className="block text-left hover:text-white transition-colors">
                Terms & Conditions
              </button>
              <button onClick={onOpenTerms} className="block text-left hover:text-white transition-colors">
                Privacy Policy
              </button>
              <button onClick={onOpenConsultation} className="block text-left hover:text-white transition-colors">
                Contact Us
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-[#FF7F50] font-bold">Social</p>
            <div className="flex flex-wrap gap-3 text-gray-300">
              <a href={SITE_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF7F50] transition-colors" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
              <a href={SITE_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF7F50] transition-colors" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
              <a href={SITE_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF7F50] transition-colors" aria-label="Facebook"><Facebook className="h-5 w-5" /></a>
              <a href={SITE_INFO.socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF7F50] transition-colors" aria-label="X"><Twitter className="h-5 w-5" /></a>
              <a href={SITE_INFO.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF7F50] transition-colors" aria-label="YouTube"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>
        </div>

        <div className="pt-8 text-center text-[11px] text-gray-500 font-mono">
          © 2026 Aligned Flow 247. All rights reserved. Precision-Engineered Conversion Architecture.
        </div>
      </div>
    </footer>
  );
};
