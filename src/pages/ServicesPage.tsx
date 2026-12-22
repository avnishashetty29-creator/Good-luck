import { CheckCircle2, Phone } from 'lucide-react';
import { PagePath, SERVICES, SERVICES_FAQS, SITE } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { KnowledgeGuidesSection } from '../components/KnowledgeGuidesSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCallBand } from '../components/FinalCallBand';
import { trackCallClick } from '../utils/tracking';

interface ServicesPageProps {
  onNavigate: (path: PagePath) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="page-enter">
      <SeoHead path="/refrigerator-repair-services/" faqs={SERVICES_FAQS} />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#092B59] via-[#0755C9] to-[#2583E8] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs currentLabel="Repairs" onNavigate={onNavigate} light />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Refrigerator Repairs and Maintenance in Delhi
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#EAF4FF]">
              Explore all eight refrigerator repair and upkeep areas offered by Iceland
              Refrigeration. Call {SITE.phoneDisplay} directly to discuss your symptom.
            </p>
          </div>

          {/* Interactive quick-jump anchor nav */}
          <div className="mt-9 flex flex-wrap gap-2">
            {SERVICES.map((repair) => (
              <a
                key={repair.id}
                href={`#${repair.id}`}
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-medium text-white whitespace-nowrap transition-colors"
              >
                {repair.number}. {repair.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Individual Repair Sections */}
      <div>
        {SERVICES.map((repair, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={repair.id}
              id={repair.id}
              className={`scroll-mt-24 py-16 sm:py-20 border-b border-[#D8E6F7] ${
                isEven ? 'bg-[#F5F8FC]' : 'bg-white'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="rounded-2xl overflow-hidden border border-[#D8E6F7] aspect-[4/3] lg:h-full bg-[#EAF4FF]">
                      <SiteImage
                        src={repair.image}
                        alt={repair.alt}
                        className="w-full h-full object-cover"
                        fallbackTitle={repair.title}
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 flex flex-col justify-center ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#0755C9] mb-2 tabular-nums">
                      Repair {repair.number}
                    </p>
                    <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#092B59]">
                      {repair.title}
                    </h2>
                    <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#334E72]">
                      {repair.description}
                    </p>

                    <div className="mt-6">
                      <h3 className="font-display text-sm font-semibold text-[#092B59] mb-3">
                        Common Problems Covered
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {repair.commonProblems.map((prob) => (
                          <li key={prob} className="flex items-start gap-2 text-sm text-[#334E72]">
                            <CheckCircle2
                              className="w-4 h-4 text-[#0755C9] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{prob}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <a
                        href={SITE.phoneHref}
                        onClick={() => trackCallClick('service_section', repair.id)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Call {SITE.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </section>
          );
        })}
      </div>

      {/* Full 8-Article Refrigerator Repair Knowledge Section */}
      <KnowledgeGuidesSection onNavigate={onNavigate} />

      {/* Repairs FAQs */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-[#D8E6F7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Questions & Answers</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
              Frequently Asked Questions About Our Repairs
            </h2>
          </div>
          <FaqAccordion items={SERVICES_FAQS} onNavigate={onNavigate} />
        </div>
      </section>

      <FinalCallBand
        heading="Not Sure Which Repair Your Refrigerator Needs?"
        description="Call 7042954877 and describe what your refrigerator is doing. We will help guide you on the right inspection step for your model."
      />
    </div>
  );
}
