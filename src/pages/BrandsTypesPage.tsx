import { useState } from 'react';
import { Phone } from 'lucide-react';
import {
  BRANDS_FAQS,
  COMMON_PROBLEMS,
  FRIDGE_TYPES,
  FridgeTypeKey,
  PagePath,
  SITE,
  SUPPORTED_BRANDS,
} from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FridgeTypeGraphic } from '../components/FridgeTypeGraphic';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCallBand } from '../components/FinalCallBand';
import { trackCallClick } from '../utils/tracking';

interface BrandsTypesPageProps {
  onNavigate: (path: PagePath) => void;
}

type TypeFilter = 'all' | 'layout' | 'cooling';

const LAYOUT_KEYS: FridgeTypeKey[] = ['single-door', 'double-door', 'triple-door', 'side-by-side'];
const COOLING_KEYS: FridgeTypeKey[] = ['frost-free', 'direct-cool'];

export function BrandsTypesPage({ onNavigate }: BrandsTypesPageProps) {
  const [filter, setFilter] = useState<TypeFilter>('all');

  const visibleTypes = FRIDGE_TYPES.filter((t) => {
    if (filter === 'layout') return LAYOUT_KEYS.includes(t.key);
    if (filter === 'cooling') return COOLING_KEYS.includes(t.key);
    return true;
  });

  return (
    <div className="page-enter">
      <SeoHead path="/refrigerator-brands-types/" faqs={BRANDS_FAQS} />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#092B59] via-[#0755C9] to-[#2583E8] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs currentLabel="Models & Types" onNavigate={onNavigate} light />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Refrigerator Repair for All Major Brands and Models
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#EAF4FF]">
              Independent repair assistance in Delhi for residential refrigerators and commercial
              cooling units across common door and cooling configurations. Call{' '}
              {SITE.phoneDisplay} with your model details.
            </p>
          </div>
        </div>
      </section>

      {/* Supported Categories */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Units We Repair</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#092B59]">
              All Major Residential & Commercial Units
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#334E72]">
              Iceland Refrigeration is an independent local repair provider. We are not affiliated
              with or endorsed by any appliance manufacturer. Confirm your specific model when you
              call.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUPPORTED_BRANDS.map((category) => (
              <article
                key={category.name}
                className="bg-[#F5F8FC] rounded-2xl border border-[#D8E6F7] p-7 flex flex-col justify-between hover:border-[#2583E8] transition-colors"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#D8E6F7]">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#092B59]">
                      {category.name}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-[#0755C9]">{category.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334E72]">{category.note}</p>
                  <p className="mt-4 text-xs text-[#334E72]">
                    {category.commonFocus.join(' · ')}
                  </p>
                </div>

                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('brand_card', category.name)}
                  className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call for Repair Info</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Refrigerator Types */}
      <section className="py-16 sm:py-24 bg-frost-grid border-t border-b border-[#D8E6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">
                Refrigerator Configurations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#092B59]">
                Types of Refrigerators We Repair
              </h2>
            </div>

            {/* Clean interactive filter bar */}
            <div
              role="group"
              aria-label="Filter refrigerator types"
              className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-[#D8E6F7] self-start"
            >
              {[
                { key: 'all' as TypeFilter, label: 'All Types' },
                { key: 'layout' as TypeFilter, label: 'Door Layouts' },
                { key: 'cooling' as TypeFilter, label: 'Cooling Systems' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    filter === tab.key
                      ? 'bg-[#0755C9] text-white'
                      : 'text-[#334E72] hover:text-[#092B59] hover:bg-[#EAF4FF]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTypes.map((fridge) => (
              <article
                key={fridge.key}
                className="bg-white rounded-2xl border border-[#D8E6F7] p-6 flex flex-col justify-between"
              >
                <div>
                  <FridgeTypeGraphic type={fridge.key} className="w-full h-36 mb-5" />
                  <h3 className="font-display text-xl font-bold text-[#092B59]">
                    {fridge.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334E72]">
                    {fridge.summary}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[#EAF4FF] space-y-1.5 text-xs text-[#092B59]">
                    {fridge.typicalIssues.map((issue) => (
                      <li key={issue}>· {issue}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('fridge_type_card', fridge.key)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0755C9] hover:text-[#092B59] tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {SITE.phoneDisplay}</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Across Models</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
              Common Problems Across Refrigerator Types
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {COMMON_PROBLEMS.map((problem) => (
              <div key={problem.number} className="pt-4 border-t border-[#D8E6F7]">
                <h3 className="font-display text-base font-semibold text-[#092B59]">
                  {problem.number}. {problem.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334E72]">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Models & Types FAQs */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-[#D8E6F7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Questions & Answers</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
              Frequently Asked Questions About Models & Types
            </h2>
          </div>
          <FaqAccordion items={BRANDS_FAQS} onNavigate={onNavigate} />
        </div>
      </section>

      <FinalCallBand
        heading="Need Repair Help for a Residential or Commercial Refrigerator?"
        description="Call 7042954877 directly and tell us your refrigerator door type, cooling system, and symptom."
      />
    </div>
  );
}
