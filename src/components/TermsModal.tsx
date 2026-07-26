import React from 'react';
import { X } from 'lucide-react';
import { SITE_INFO } from '../data/content';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl overflow-y-auto rounded-xl border border-gray-300/60 bg-white p-8 shadow-2xl max-h-[85vh] text-[13px] leading-6 text-gray-900 font-sans">
        <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#0A6B7C] font-semibold">Terms & Conditions</p>
            <h2 className="mt-3 text-xl font-bold text-gray-900">Aligned Flow 247</h2>
            <p className="text-xs text-gray-600 mt-1">Last Updated: January 2026</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-600 transition hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 text-gray-800">
          <section>
            <p>
              Welcome to Aligned Flow 247 ("Company", "we", "our", "us"). By using our website or services, you agree to these Terms and Conditions.
            </p>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-gray-700">1. Services Scope</h3>
            <p>
              Aligned Flow 247 provides conversion rate optimization (CRO), positioning, messaging, copywriting, and web development for technical service businesses. All deliverables are governed by individual client agreements executed prior to project work.
            </p>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-gray-700">2. Intellectual Property Rights</h3>
            <p>
              Once all fees are paid in full, clients receive ownership of bespoke deliverables created during the engagement, including website copy, messaging playbooks, and custom designs.
            </p>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-gray-700">3. Consultations & Audit Reports</h3>
            <p>
              Free 30-minute consultations and 12-hour pre-call audit reports are delivered for diagnostic purposes only. They do not guarantee revenue or represent a binding operational commitment unless separate service contracts are agreed.
            </p>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-gray-700">4. Limitation of Liability</h3>
            <p>
              To the fullest extent permitted by law, Aligned Flow 247 is not liable for indirect, incidental, or consequential damages from website downtime, hosting failures, or changes in third-party search engine algorithms.
            </p>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-gray-700">5. Governing Law</h3>
            <p>
              These terms are governed by the laws of Victoria, Australia. Any disputes shall be resolved in the state or federal courts located in Melbourne.
            </p>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-gray-700">6. Contact Information</h3>
            <p className="text-gray-700">
              Questions about these terms may be sent to:
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Email: {SITE_INFO.email}
              <br />
              Phone: {SITE_INFO.phoneFormatted}
              <br />
              Location: {SITE_INFO.location}
            </p>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 text-right">
          <button
            onClick={onClose}
            className="rounded-full bg-[#0A6B7C] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#074f5c]"
          >
            Close document
          </button>
        </div>
      </div>
    </div>
  );
};
