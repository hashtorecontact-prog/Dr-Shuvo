import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from './SeoHead';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#172B4D]/70">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 text-[#172B4D]/40 shrink-0"
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-[#0B2D5C]">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="font-medium text-[#1769D2] hover:text-[#0B2D5C] transition-colors"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
