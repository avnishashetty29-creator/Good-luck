import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS, PagePath, SITE } from '../data/siteData';
import { BrandMark } from './BrandMark';
import { trackCallClick } from '../utils/tracking';

interface HeaderProps {
  currentPath: PagePath;
  onNavigate: (path: PagePath) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: PagePath) => {
    e.preventDefault();
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D8E6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2 text-[#092B59] whitespace-nowrap shrink-0 group min-w-0"
          aria-label="Iceland Refrigeration Home"
        >
          <BrandMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display font-bold text-[14px] sm:text-[17px] tracking-tight text-[#092B59] truncate">
            Iceland Refrigeration
          </span>
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-[#0755C9]'
                    : 'text-[#334E72] hover:text-[#0755C9]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#0755C9] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact secondary header call button (desktop) */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={SITE.phoneHref}
            onClick={() => trackCallClick('header')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0755C9] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#092B59] transition-colors duration-150 tabular-nums"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{SITE.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile compact call icon + menu toggle */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <a
            href={SITE.phoneHref}
            onClick={() => trackCallClick('header_mobile')}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EAF4FF] text-[#0755C9] hover:bg-[#0755C9] hover:text-white transition-colors"
            aria-label={`Call ${SITE.phoneDisplay}`}
            title={`Call ${SITE.phoneDisplay}`}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#092B59] hover:bg-[#EAF4FF] transition-colors shrink-0"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-t border-[#D8E6F7] shadow-lg"
        >
          <nav aria-label="Mobile" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`px-3 py-3 rounded-lg text-[15px] font-medium transition-colors ${
                    active
                      ? 'bg-[#EAF4FF] text-[#0755C9]'
                      : 'text-[#092B59] hover:bg-[#F5F8FC]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={SITE.phoneHref}
              onClick={() => trackCallClick('header_mobile')}
              className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0755C9] text-white text-sm font-semibold tabular-nums hover:bg-[#092B59] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Now · {SITE.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
