import { Phone } from 'lucide-react';
import { SITE } from '../data/siteData';
import { trackCallClick } from '../utils/tracking';

interface FinalCallBandProps {
  heading?: string;
  description?: string;
}

export function FinalCallBand({
  heading = 'Need Refrigerator Repair in Delhi? Call Us',
  description = 'Speak directly with Iceland Refrigeration to describe your fridge cooling problem, noise, leak, or electrical issue and confirm technician availability.',
}: FinalCallBandProps) {
  return (
    <section className="bg-gradient-to-br from-[#092B59] via-[#0755C9] to-[#2583E8] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {heading}
            </h2>
            <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-[#EAF4FF]">
              {description}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <a
              href={SITE.phoneHref}
              onClick={() => trackCallClick('final_cta')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-[#0755C9] font-display text-base font-bold hover:bg-[#EAF4FF] transition-colors shadow-lg shadow-[#092B59]/20 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Call Now · {SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
