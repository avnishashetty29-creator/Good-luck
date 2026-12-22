import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Phone } from 'lucide-react';
import { KNOWLEDGE_ARTICLES } from '../data/knowledgeData';
import { PagePath, SITE } from '../data/siteData';
import { SiteImage } from './SiteImage';
import { trackCallClick } from '../utils/tracking';

interface KnowledgeGuidesSectionProps {
  onNavigate: (path: PagePath) => void;
  previewCount?: number;
}

export function KnowledgeGuidesSection({
  onNavigate,
  previewCount,
}: KnowledgeGuidesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const articles = previewCount ? KNOWLEDGE_ARTICLES.slice(0, previewCount) : KNOWLEDGE_ARTICLES;

  return (
    <section
      id="repair-guides"
      className="scroll-mt-24 py-16 sm:py-24 bg-white border-t border-[#D8E6F7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">
              Refrigerator Care Knowledge Base
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#092B59]">
              Helpful Refrigerator Repair & Maintenance Guides
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#334E72]">
              Practical, plain-language advice for homeowners in Delhi covering cooling checks,
              compressor signs, gas filling misconceptions, and seasonal upkeep.
            </p>
          </div>
          {previewCount && (
            <a
              href="/refrigerator-repair-services/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/refrigerator-repair-services/');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0755C9] hover:text-[#092B59] whitespace-nowrap shrink-0"
            >
              <span>Read all 8 guides on Repairs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => {
            const isExpanded = expandedId === article.id;
            return (
              <article
                key={article.id}
                className={`rounded-2xl border bg-[#F5F8FC] overflow-hidden flex flex-col transition-colors ${
                  isExpanded ? 'border-[#0755C9] md:col-span-2' : 'border-[#D8E6F7]'
                }`}
              >
                <div
                  className={`grid grid-cols-1 ${
                    isExpanded ? 'lg:grid-cols-12' : 'sm:grid-cols-12'
                  } items-stretch`}
                >
                  <div
                    className={`${
                      isExpanded ? 'lg:col-span-4 aspect-[4/3] lg:aspect-auto' : 'sm:col-span-4 aspect-[4/3] sm:aspect-auto'
                    } overflow-hidden bg-[#EAF4FF]`}
                  >
                    <SiteImage
                      src={article.image}
                      alt={article.alt}
                      className="w-full h-full object-cover"
                      fallbackTitle={article.title}
                    />
                  </div>
                  <div
                    className={`${
                      isExpanded ? 'lg:col-span-8' : 'sm:col-span-8'
                    } p-6 flex flex-col justify-between bg-white`}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#0755C9] tabular-nums mb-1.5">
                        Guide {article.number}
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#092B59]">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#334E72]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : article.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0755C9] hover:text-[#092B59]"
                      >
                        <span>{isExpanded ? 'Hide guide' : 'Read guide'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                      <a
                        href={article.relatedServicePath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(article.relatedServicePath);
                        }}
                        className="text-xs sm:text-sm font-medium text-[#334E72] hover:text-[#0755C9]"
                      >
                        {article.relatedServiceLabel}
                      </a>
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-6 py-7 sm:px-8 border-t border-[#D8E6F7] bg-[#F5F8FC]">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {article.sections.map((section) => (
                        <div key={section.heading}>
                          <h4 className="font-display text-[15px] font-semibold text-[#092B59] mb-2">
                            {section.heading}
                          </h4>
                          <p className="text-sm leading-relaxed text-[#334E72]">{section.body}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#D8E6F7] flex flex-wrap items-center justify-between gap-4">
                      <a
                        href={article.relatedServicePath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(article.relatedServicePath);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0755C9] hover:text-[#092B59]"
                      >
                        <span>{article.relatedServiceLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE.phoneHref}
                        onClick={() => trackCallClick('guide_article', article.id)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0755C9] text-white text-xs sm:text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Call Now · {SITE.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
