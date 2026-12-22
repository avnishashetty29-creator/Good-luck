import { Phone } from 'lucide-react';
import { SITE } from '../data/siteData';
import { trackCallClick } from '../utils/tracking';

/**
 * Compact, clean circular floating call button for both desktop and mobile.
 * Desktop: 48x48px circle bottom-right with subtle hover tooltip.
 * Mobile: 46x46px circle bottom-right respecting safe-area inset so it avoids covering content or menus.
 */
export function FloatingCallButton() {
  return (
    <div
      className="fixed right-4 sm:right-6 z-40 group"
      style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.25rem)' }}
    >
      {/* Desktop hover tooltip */}
      <span
        role="tooltip"
        className="hidden md:block pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute right-14 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-md bg-[#092B59] text-white text-xs font-medium whitespace-nowrap shadow-md"
      >
        Call Iceland Refrigeration
      </span>

      <a
        href={SITE.phoneHref}
        onClick={() => trackCallClick('floating')}
        aria-label="Call Iceland Refrigeration"
        title="Call Iceland Refrigeration"
        className="w-[46px] h-[46px] sm:w-12 sm:h-12 rounded-full bg-[#0755C9] hover:bg-[#092B59] text-white flex items-center justify-center shadow-lg shadow-[#092B59]/25 hover:scale-105 active:scale-95 transition-all duration-150 border border-white/20"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>
    </div>
  );
}
