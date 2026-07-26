import React, { useState } from 'react';
import { X, Calendar, ArrowUpRight, CheckCircle2, Globe, Mail, User, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/content';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    phone: '',
    monthlyTraffic: '1k-5k',
    biggestChallenge: 'Messaging & Positioning Gaps',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Open Cal.com link in new tab or redirect
    setTimeout(() => {
      window.open(SITE_INFO.bookingUrl, '_blank');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1a1a1a]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#0A6B7C]/20 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#074f5c] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#e05c28] text-white flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-white">
                Free 30-Minute Consultation
              </h3>
              <p className="text-xs text-[#cad7d2]">
                12-Hour Pre-Call Audit included · No pitch pressure
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-4 rounded-xl bg-[#e6f4f7] border border-[#0A6B7C]/20 text-xs text-[#074f5c] font-medium space-y-1">
                <div className="font-bold text-[#0A6B7C]">
                  <span>What happens next:</span>
                </div>
                <p>
                  12 hours before our call, our team performs a preliminary audit of your messaging, UX, load speed, and SEO. You receive the roadmap free whether we work together or not.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1a1a1a] mb-1">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Heather Maguire"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#ECEAE1]/40 border border-[#0A6B7C]/20 text-xs text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#0A6B7C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1a1a1a] mb-1">
                    Work Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="heather@company.com"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#ECEAE1]/40 border border-[#0A6B7C]/20 text-xs text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#0A6B7C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1a1a1a] mb-1">
                    Website URL *
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="url"
                      required
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      placeholder="https://yourcompany.com"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#ECEAE1]/40 border border-[#0A6B7C]/20 text-xs text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#0A6B7C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1a1a1a] mb-1">
                    Phone / WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+61 478 741 223"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#ECEAE1]/40 border border-[#0A6B7C]/20 text-xs text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#0A6B7C]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1a1a1a] mb-1">
                  Primary Goal / Biggest Bottleneck
                </label>
                <select
                  value={formData.biggestChallenge}
                  onChange={(e) => setFormData({ ...formData, biggestChallenge: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#ECEAE1]/40 border border-[#0A6B7C]/20 text-xs text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#0A6B7C]"
                >
                  <option value="Messaging & Positioning Gaps">
                    Messaging & Positioning Gaps (Tired of explaining what we do)
                  </option>
                  <option value="Traffic but Low Conversion Rate">
                    Traffic but Low Conversion Rate (Visitors bounce)
                  </option>
                  <option value="Unqualified Leads on Sales Calls">
                    Unqualified Leads on Sales Calls
                  </option>
                  <option value="Complete Website Rebuild Evaluation">
                    Evaluating Website Rebuild vs Copy Fix
                  </option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#e05c28] hover:bg-[#FF7F50] text-white font-extrabold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 active:scale-95 glow-orange"
                >
                  <span>Continue To Calendar Booking</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-center pt-2">
                <a
                  href={SITE_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#0A6B7C] font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>Or open Cal.com scheduler directly in new window</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-heading font-extrabold text-2xl text-[#1a1a1a]">
                Diagnostic Audit Requested!
              </h4>
              <p className="text-sm text-[#555555] max-w-md mx-auto">
                Connecting you to the official Aligned Flow 247 calendar scheduler ({SITE_INFO.bookingUrl})...
              </p>
              <div className="pt-4">
                <a
                  href={SITE_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A6B7C] text-white rounded-xl text-xs font-bold hover:bg-[#074f5c] shadow"
                >
                  <span>Click here if window did not open</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
