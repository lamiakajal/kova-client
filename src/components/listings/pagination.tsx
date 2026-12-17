import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { buildHref, type ListingSearchParams } from '@/lib/listing-search';
import { cn } from '@/lib/utils';

interface PaginationProps {
  basePath: string;
  params: ListingSearchParams;
  totalPages: number;
}

/** Page numbers around the current page, with the first and last page always reachable. */
function visiblePages(current: number, total: number) {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);

  const result: (number | 'gap')[] = [];
  sorted.forEach((page, index) => {
    const previous = sorted[index - 1];
    if (previous && page - previous > 1) result.push('gap');
    result.push(page);
  });
  return result;
}

const itemClass =
  'inline-flex size-10 items-center justify-center rounded-full border text-sm font-medium transition-colors';

export function Pagination({ basePath, params, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  const current = Math.min(params.page, totalPages);
  const link = (page: number) => buildHref(basePath, params, { page });

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      {current > 1 ? (
        <Link
          href={link(current - 1)}
          aria-label="Previous page"
          className={cn(itemClass, 'border-line bg-surface text-ink hover:bg-subtle')}
        >
          <ChevronLeft className="size-4" />
        </Link>
      ) : (
        <span aria-hidden="true" className={cn(itemClass, 'border-line text-muted opacity-40')}>
          <ChevronLeft className="size-4" />
        </span>
      )}

      {visiblePages(current, totalPages).map((page, index) =>
        page === 'gap' ? (
          <span key={`gap-${index}`} className="px-1 text-muted">
            …
          </span>
        ) : (
          <Link
            key={page}
            href={link(page)}
            aria-label={`Page ${page}`}
            aria-current={page === current ? 'page' : undefined}
            className={cn(
              itemClass,
              page === current
                ? 'border-primary bg-primary text-primary-fg'
                : 'border-line bg-surface text-ink hover:bg-subtle',
            )}
          >
            {page}
          </Link>
        ),
      )}

      {current < totalPages ? (
        <Link
          href={link(current + 1)}
          aria-label="Next page"
          className={cn(itemClass, 'border-line bg-surface text-ink hover:bg-subtle')}
        >
          <ChevronRight className="size-4" />
        </Link>
      ) : (
        <span aria-hidden="true" className={cn(itemClass, 'border-line text-muted opacity-40')}>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
