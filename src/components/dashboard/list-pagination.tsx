import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ListPaginationProps {
  basePath: string;
  page: number;
  totalPages: number;
  /** Other query parameters to keep, such as the active status filter. */
  query?: Record<string, string | undefined>;
}

export function ListPagination({ basePath, page, totalPages, query = {} }: ListPaginationProps) {
  if (totalPages <= 1) return null;

  const href = (target: number) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) if (value) params.set(key, value);
    if (target > 1) params.set('page', String(target));
    const text = params.toString();
    return text ? `${basePath}?${text}` : basePath;
  };

  const base =
    'inline-flex h-9 items-center gap-1 rounded-full border border-line bg-surface px-4 text-sm';

  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center justify-between">
      {page > 1 ? (
        <Link href={href(page - 1)} className={cn(base, 'text-ink hover:bg-subtle')}>
          <ChevronLeft className="size-4" />
          Previous
        </Link>
      ) : (
        <span className={cn(base, 'text-muted opacity-40')}>
          <ChevronLeft className="size-4" />
          Previous
        </span>
      )}
      <span className="text-sm text-muted">
        Page {page} of {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={href(page + 1)} className={cn(base, 'text-ink hover:bg-subtle')}>
          Next
          <ChevronRight className="size-4" />
        </Link>
      ) : (
        <span className={cn(base, 'text-muted opacity-40')}>
          Next
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
