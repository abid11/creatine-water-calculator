import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { Link } from '../components/Link';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { CONTACT_EMAIL } from '../lib/seo';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 space-y-8">
      <header className="space-y-3 pb-6 border-b border-[#DCE5EE]">
        <p className="text-xs font-medium text-[#0F5C73]">Contact</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A26]">
          Contact Creatine Water Calculator
        </h1>
        <p className="text-base text-[#4A5C6E] leading-relaxed">
          Spotted a calculation question, typo in a guide, or accessibility issue? Reach out directly by email.
        </p>
      </header>

      <section className="bg-white border border-[#D9E2EC] rounded-xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-[#0F5C73] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-[#0E1A26]">Direct email</h2>
            <p className="text-sm text-[#4A5C6E] leading-relaxed">
              Because this is a privacy-first static web app with no backend form storage, messages are handled via direct
              email:
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 font-mono text-sm sm:text-base font-semibold text-[#0F5C73] hover:text-[#0B4657] underline underline-offset-4 break-all"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="text-xs text-[#627D98] pt-1">
              Typical reply window: 2–3 business days for feedback, editorial corrections, or partnership inquiries.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0E1A26]">What we can help with</h2>
        <ul className="space-y-2 text-base text-[#243B53] leading-relaxed list-disc pl-5">
          <li>Questions about the hydration formula or unit conversions (mL, L, fl oz, cups, bottles).</li>
          <li>Suggestions for future creatine hydration reference charts or guides.</li>
          <li>Accessibility feedback or broken-link reports across mobile and desktop browsers.</li>
          <li>Privacy, cookie consent, or general site inquiries.</li>
        </ul>
      </section>

      <DisclaimerBanner />

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          to="/"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0F5C73] text-white hover:bg-[#0B4657] transition-colors min-h-[44px]"
        >
          Back to calculator
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <Link
          to="/about"
          onNavigate={onNavigate}
          className="text-sm font-semibold text-[#0F5C73] hover:underline underline-offset-4"
        >
          Read our methodology
        </Link>
      </div>
    </div>
  );
};
