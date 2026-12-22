import React from 'react';
import { Link } from './Link';

export type ConsentChoice = 'accepted' | 'declined';

interface CookieBannerProps {
  visible: boolean;
  onChoose: (choice: ConsentChoice) => void;
  onNavigate: (path: string) => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ visible, onChoose, onNavigate }) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="no-print fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#D9E2EC] shadow-[0_-4px_20px_rgba(14,26,38,0.06)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#334E68] leading-snug max-w-2xl">
          We store your cookie preference locally in your browser. Calculator inputs stay on your device. If advertising is
          enabled in the future, cookies may be used according to our{' '}
          <Link
            to="/privacy"
            onNavigate={onNavigate}
            className="font-medium text-[#0F5C73] underline underline-offset-2 hover:text-[#0B4657]"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onChoose('declined')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white text-[#0E1A26] border border-[#CBD5E1] hover:border-[#0E1A26] transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onChoose('accepted')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F5C73] text-white hover:bg-[#0B4657] transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};
