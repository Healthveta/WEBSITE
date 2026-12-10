import { Menu, X } from 'lucide-react';
import { MouseEvent, useState } from 'react';
import { getPageHref, NAV_ITEMS, PageId, ServicePillarId } from '../data/healthvetaData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
}

export function HealthVetaLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={inverted ? '#1D63ED' : '#0A2540'}
        />
        <path
          d="M16 7V25M7 16H25"
          stroke={inverted ? '#FFFFFF' : '#1D63ED'}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <rect x="13.5" y="13.5" width="5" height="5" rx="1" fill="#FFFFFF" />
      </svg>
      <span
        className={`font-['Plus_Jakarta_Sans'] text-xl font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#0A2540]'
        }`}
      >
        Health<span className="text-[#1D63ED]">Veta</span>
      </span>
    </span>
  );
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D6E4FF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single line, no clutter) */}
        <a
          href={getPageHref('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63ED] rounded-md"
          aria-label="HealthVeta Home"
        >
          <HealthVetaLogo />
        </a>

        {/* Zone 2: Center page links (clean typography, active underline) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={getPageHref(item.id)}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63ED] rounded-sm ${
                  isActive
                    ? 'text-[#1D63ED] font-semibold'
                    : 'text-[#0A2540]/75 hover:text-[#0A2540]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1D63ED]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA button + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getPageHref('contact')}
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D63ED]"
          >
            Book a Call
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D6E4FF] text-[#0A2540] hover:bg-[#F4F8FF] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#D6E4FF] shadow-lg">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-[1280px] mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={getPageHref(item.id)}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F4F8FF] text-[#1D63ED] font-semibold'
                      : 'text-[#0A2540] hover:bg-[#F4F8FF]/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#D6E4FF]">
              <a
                href={getPageHref('contact')}
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="block text-center w-full py-3 px-4 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors cursor-pointer"
              >
                Book a Call
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
