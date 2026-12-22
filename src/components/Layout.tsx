import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from './Link';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onResetCookies: () => void;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { label: 'Calculator', path: '/' },
  { label: 'Guides', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const Layout: React.FC<LayoutProps> = ({ currentPath, onNavigate, onResetCookies, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFC] text-[#0E1A26]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0F5C73] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#D9E2EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <Link
            to="/"
            onNavigate={handleNav}
            className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-[#0E1A26] whitespace-nowrap shrink-0 hover:text-[#0F5C73] transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0">
              <rect width="64" height="64" rx="14" fill="#0F5C73" />
              <path
                d="M32 12C32 12 16 30.2 16 40.5C16 49.0604 23.1634 56 32 56C40.8366 56 48 49.0604 48 40.5C48 30.2 32 12 32 12Z"
                fill="#FFFFFF"
              />
              <path
                d="M23 41C24.5 46.2 28.2 49.5 33 49.8"
                stroke="#0F5C73"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
            Creatine Water Calculator
          </Link>

          {/* Zone 2: 4 clean single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onNavigate={handleNav}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    active
                      ? 'text-[#0F5C73] border-[#0F5C73] font-semibold'
                      : 'text-[#4A5C6E] border-transparent hover:text-[#0E1A26]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/"
              onNavigate={handleNav}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F5C73] text-white hover:bg-[#0B4657] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
            >
              Calculate intake
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D9E2EC] text-[#0E1A26] hover:bg-[#EFF4F8] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-t border-[#E6EDF3] px-4 py-3 space-y-1"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onNavigate={handleNav}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center px-3 py-3 text-sm font-medium rounded-lg min-h-[44px] transition-colors ${
                    active ? 'bg-[#E6F3F7] text-[#0F5C73] font-semibold' : 'text-[#0E1A26] hover:bg-[#F7FAFC]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#D9E2EC] mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E6EDF3]">
            <div className="md:col-span-5 space-y-3">
              <Link
                to="/"
                onNavigate={handleNav}
                className="inline-block text-base font-bold text-[#0E1A26] hover:text-[#0F5C73] transition-colors"
              >
                Creatine Water Calculator
              </Link>
              <p className="text-sm text-[#4A5C6E] leading-relaxed max-w-sm">
                A free, client-side educational tool helping healthy adults estimate daily fluid intake alongside creatine
                monohydrate using transparent bodyweight and workout assumptions.
              </p>
              <p className="text-xs text-[#627D98] leading-relaxed max-w-sm">
                Educational use only — not medical advice. Consult a qualified healthcare professional if you have kidney
                issues, take medication, or are pregnant or nursing. Always follow your product label.
              </p>
            </div>

            <div className="md:col-span-2 space-y-2.5">
              <h2 className="text-xs font-semibold text-[#0E1A26]">Site</h2>
              <ul className="space-y-2 text-sm text-[#4A5C6E]">
                <li>
                  <Link to="/" onNavigate={handleNav} className="hover:text-[#0F5C73] transition-colors">
                    Calculator
                  </Link>
                </li>
                <li>
                  <Link to="/blog" onNavigate={handleNav} className="hover:text-[#0F5C73] transition-colors">
                    Hydration Guides
                  </Link>
                </li>
                <li>
                  <Link to="/about" onNavigate={handleNav} className="hover:text-[#0F5C73] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" onNavigate={handleNav} className="hover:text-[#0F5C73] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/contact" onNavigate={handleNav} className="hover:text-[#0F5C73] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5 space-y-2.5">
              <h2 className="text-xs font-semibold text-[#0E1A26]">Popular Guides</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#4A5C6E]">
                <li>
                  <Link
                    to="/blog/how-much-water-with-creatine"
                    onNavigate={handleNav}
                    className="hover:text-[#0F5C73] transition-colors"
                  >
                    How much water with creatine
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/creatine-loading-phase-hydration"
                    onNavigate={handleNav}
                    className="hover:text-[#0F5C73] transition-colors"
                  >
                    Loading phase hydration
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/3g-vs-5g-creatine-maintenance"
                    onNavigate={handleNav}
                    className="hover:text-[#0F5C73] transition-colors"
                  >
                    3 g vs 5 g maintenance
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/best-time-to-take-creatine"
                    onNavigate={handleNav}
                    className="hover:text-[#0F5C73] transition-colors"
                  >
                    Best time to take creatine
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/creatine-bloating-and-water-retention"
                    onNavigate={handleNav}
                    className="hover:text-[#0F5C73] transition-colors"
                  >
                    Bloating &amp; water retention
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/water-per-day-by-bodyweight"
                    onNavigate={handleNav}
                    className="hover:text-[#0F5C73] transition-colors"
                  >
                    Water per day by bodyweight
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#627D98]">
            <p>© {new Date().getFullYear()} Creatine Water Calculator. All calculations run locally in your browser.</p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" onNavigate={handleNav} className="hover:text-[#0F5C73] transition-colors">
                Privacy
              </Link>
              <button
                type="button"
                onClick={onResetCookies}
                className="hover:text-[#0F5C73] transition-colors cursor-pointer"
              >
                Cookie preferences
              </button>
              <a href="mailto:m.huzaifa1abid@gmail.com" className="hover:text-[#0F5C73] transition-colors">
                m.huzaifa1abid@gmail.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
