import React from 'react';
import { Link } from '../components/Link';
import { CONTACT_EMAIL } from '../lib/seo';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
  onResetCookies: () => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate, onResetCookies }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 space-y-8">
      <header className="space-y-3 pb-6 border-b border-[#DCE5EE]">
        <p className="text-xs font-medium text-[#627D98]">Updated December 22, 2026</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A26]">Privacy Policy</h1>
        <p className="text-base text-[#4A5C6E] leading-relaxed">
          How Creatine Water Calculator handles browser storage, cookies, privacy, and potential future advertising.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0E1A26]">1. Client-side calculations only</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          All calculations on Creatine Water Calculator run 100% locally inside your web browser using JavaScript. Your
          bodyweight, creatine dose, phase, climate, workout duration, and sweat level inputs are never sent to a server,
          stored in a database, or linked to your identity. We do not offer user accounts, logins, or camera features.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0E1A26]">2. Cookies &amp; local storage</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          We use browser <span className="font-mono text-sm">localStorage</span> solely to remember your cookie banner choice
          (<span className="font-mono text-sm">accepted</span> or <span className="font-mono text-sm">declined</span>) so you
          are not prompted on every visit. You can change or clear that preference at any time below or through your browser
          settings.
        </p>
        <button
          type="button"
          onClick={onResetCookies}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-white text-[#0E1A26] border border-[#CBD5E1] hover:border-[#0F5C73] hover:text-[#0F5C73] transition-colors min-h-[40px] cursor-pointer"
        >
          Update cookie preference
        </button>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0E1A26]">3. Future Google AdSense &amp; third-party advertising</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          This website does not currently serve personalized ads or load an active Google AdSense publisher script. In the
          future, if Google AdSense is enabled to support hosting and editorial costs, third-party vendors (including
          Google) may use cookies to serve ads based on a visitor&apos;s prior visits to this site or other websites.
        </p>
        <p className="text-base text-[#243B53] leading-[1.75]">
          When advertising is enabled, you will be able to opt out of personalized advertising through Google&apos;s Ads
          Settings (adssettings.google.com) or by visiting www.aboutads.info/choices. Visitors who select &ldquo;Decline&rdquo;
          in our cookie banner signal their preference against non-essential cookies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0E1A26]">4. Hosting logs &amp; security</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          Static assets are served over HTTPS via standard web hosting infrastructure (such as Vercel). Hosting providers may
          briefly process standard server logs (such as IP address, browser type, and requested URL) to keep the site reliable
          and defend against automated abuse.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0E1A26]">5. External fonts</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          Typography is loaded from Google Fonts (Plus Jakarta Sans and IBM Plex Mono) to maintain consistent readability
          across devices. Google&apos;s standard font serving privacy documentation applies to those font requests.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0E1A26]">6. Questions or privacy requests</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          If you have any questions about this Privacy Policy, email{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-[#0F5C73] underline underline-offset-2 hover:text-[#0B4657]"
          >
            {CONTACT_EMAIL}
          </a>{' '}
          or visit our{' '}
          <Link
            to="/contact"
            onNavigate={onNavigate}
            className="font-semibold text-[#0F5C73] underline underline-offset-2 hover:text-[#0B4657]"
          >
            Contact page
          </Link>
          .
        </p>
      </section>
    </div>
  );
};
