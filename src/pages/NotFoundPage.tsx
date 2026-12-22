import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../components/Link';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
      <p className="font-mono text-sm font-semibold text-[#0F5C73]">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0E1A26]">Page not found</h1>
      <p className="text-base text-[#4A5C6E] leading-relaxed">
        The address you requested does not match any page on Creatine Water Calculator. Try heading back to the calculator
        or browsing our hydration guides.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0F5C73] text-white hover:bg-[#0B4657] transition-colors min-h-[44px]"
        >
          Open calculator
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <Link
          to="/blog"
          onNavigate={onNavigate}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg bg-white text-[#0E1A26] border border-[#D9E2EC] hover:border-[#0F5C73] hover:text-[#0F5C73] transition-colors min-h-[44px]"
        >
          Browse guides
        </Link>
      </div>
    </div>
  );
};
