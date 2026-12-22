import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FaqItem, PagePath } from '../data/siteData';

interface FaqAccordionProps {
  items: FaqItem[];
  onNavigate?: (path: PagePath) => void;
}

export function FaqAccordion({ items, onNavigate }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D8E6F7] border-t border-b border-[#D8E6F7]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left group"
            >
              <span className="font-display text-[15px] sm:text-[17px] font-semibold text-[#092B59] group-hover:text-[#0755C9] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#0755C9] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-4 sm:pr-8 text-[15px] leading-relaxed text-[#334E72]">
                <p>{item.answer}</p>
                {item.link && onNavigate && (
                  <a
                    href={item.link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.link!.path);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0755C9] hover:text-[#092B59]"
                  >
                    <span>{item.link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
