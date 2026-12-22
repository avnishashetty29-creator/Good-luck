import { ChevronRight } from 'lucide-react';
import { PagePath } from '../data/siteData';

interface BreadcrumbsProps {
  currentLabel: string;
  onNavigate: (path: PagePath) => void;
  light?: boolean;
}

export function Breadcrumbs({ currentLabel, onNavigate, light = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex items-center gap-2 text-xs sm:text-sm ${
          light ? 'text-[#CFE0F5]' : 'text-[#334E72]'
        }`}
      >
        <li>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className={`hover:underline ${light ? 'hover:text-white' : 'hover:text-[#0755C9]'}`}
          >
            Home
          </a>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="w-3.5 h-3.5 opacity-70" />
        </li>
        <li aria-current="page" className={light ? 'text-white font-medium' : 'text-[#092B59] font-medium'}>
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
