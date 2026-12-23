import { X } from 'lucide-react';
import Link from 'next/link';
import {
  buildHref,
  conditionOptions,
  hasActiveFilters,
  type ListingSearchParams,
} from '@/lib/listing-search';
import type { Category } from '@/lib/types';

interface ActiveFiltersProps {
  basePath: string;
  params: ListingSearchParams;
  categories: Category[];
}

/** One removable chip per applied filter, so people can see and undo what narrows the results. */
export function ActiveFilters({ basePath, params, categories }: ActiveFiltersProps) {
  if (!hasActiveFilters(params)) return null;

  const chips: { key: string; label: string; href: string }[] = [];
  const remove = (overrides: Partial<ListingSearchParams>) =>
    buildHref(basePath, params, { ...overrides, page: 1 });

  if (params.search) {
    chips.push({
      key: 'search',
      label: `Search: ${params.search}`,
      href: remove({ search: undefined }),
    });
  }
  if (params.category) {
    const name = categories.find((category) => category.slug === params.category)?.name;
    chips.push({
      key: 'category',
      label: `Category: ${name ?? params.category}`,
      href: remove({ category: undefined }),
    });
  }
  if (params.location) {
    chips.push({
      key: 'location',
      label: `Location: ${params.location}`,
      href: remove({ location: undefined }),
    });
  }
  if (params.minPrice || params.maxPrice) {
    const range =
      params.minPrice && params.maxPrice
        ? `$${params.minPrice} to $${params.maxPrice}`
        : params.minPrice
          ? `From $${params.minPrice}`
          : `Up to $${params.maxPrice}`;
    chips.push({
      key: 'price',
      label: `Price: ${range}`,
      href: remove({ minPrice: undefined, maxPrice: undefined }),
    });
  }
  for (const value of params.condition) {
    const label = conditionOptions.find((option) => option.value === value)?.label ?? value;
    chips.push({
      key: `condition-${value}`,
      label: `Condition: ${label}`,
      href: remove({ condition: params.condition.filter((item) => item !== value) }),
    });
  }

  return (
    <div className="mb-5 flex flex-wrap items-center gap-2" aria-label="Applied filters">
      {chips.map((chip) => (
        <Link
          key={chip.key}
          href={chip.href}
          aria-label={`Remove filter ${chip.label}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface py-1.5 pr-2.5 pl-3.5 text-xs font-medium text-ink transition-colors hover:bg-subtle"
        >
          {chip.label}
          <X className="size-3.5 text-muted" aria-hidden="true" />
        </Link>
      ))}
      <Link href={basePath} className="px-2 text-xs font-medium text-accent-text hover:underline">
        Clear all
      </Link>
    </div>
  );
}
