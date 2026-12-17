'use client';

import { ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  buildHref,
  sortOptions,
  type ListingSearchParams,
  type ListingSort,
} from '@/lib/listing-search';

interface SortSelectProps {
  basePath: string;
  params: ListingSearchParams;
}

export function SortSelect({ basePath, params }: SortSelectProps) {
  const router = useRouter();

  return (
    <div className="relative">
      <label htmlFor="sort" className="sr-only">
        Sort listings
      </label>
      <select
        id="sort"
        value={params.sort}
        onChange={(event) =>
          router.push(
            buildHref(basePath, params, { sort: event.target.value as ListingSort, page: 1 }),
          )
        }
        className="h-10 w-full appearance-none rounded-full border border-line bg-surface pr-10 pl-4 text-sm text-ink transition-colors hover:bg-subtle focus-visible:ring-2 focus-visible:ring-focus/30 focus-visible:outline-none sm:w-52"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
    </div>
  );
}
