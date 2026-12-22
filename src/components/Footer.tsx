import { MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS, PagePath, SITE } from '../data/siteData';
import { BrandMark } from './BrandMark';
import { trackCallClick } from '../utils/tracking';

interface FooterProps {
  onNavigate: (path: PagePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: PagePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#092B59] text-white border-t border-[#16427A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Business info */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-2.5 text-white mb-4"
            >
              <BrandMark inverted className="w-11 h-11 shrink-0" />
              <span className="font-display font-bold text-lg tracking-tight">
                {SITE.name}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#CFE0F5] max-w-md">
              Independent refrigerator repair and maintenance provider in Delhi, India. Call
              directly for cooling problems, compressor repair, gas filling, electrical diagnostics,
              and routine upkeep across all major brands, residential refrigerators, and commercial
              cooling units.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={SITE.phoneHref}
                onClick={() => trackCallClick('footer')}
                className="inline-flex items-center gap-2.5 text-base font-semibold text-white hover:text-[#9BCAFF] transition-colors tabular-nums w-fit"
              >
                <Phone className="w-4 h-4 text-[#2583E8]" aria-hidden="true" />
                <span>{SITE.phoneIntl}</span>
              </a>
              <p className="inline-flex items-center gap-2.5 text-sm text-[#CFE0F5]">
                <MapPin className="w-4 h-4 text-[#2583E8]" aria-hidden="true" />
                <span>{SITE.location}</span>
              </p>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">Quick Links</h2>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleNav(e, item.path)}
                    className="text-sm text-[#CFE0F5] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Call to action */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Need Refrigerator Repair?
            </h2>
            <p className="text-sm leading-relaxed text-[#CFE0F5] mb-5">
              Speak directly with us to discuss your refrigerator problem and confirm availability
              in your Delhi area.
            </p>
            <a
              href={SITE.phoneHref}
              onClick={() => trackCallClick('footer')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#2583E8] transition-colors tabular-nums w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Now · {SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#BFD5F0]">
          <p>
            © {SITE.year} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.location} · Direct Phone: {SITE.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
