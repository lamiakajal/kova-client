'use client';

import { Loader2, SlidersHorizontal, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  buildHref,
  conditionOptions,
  hasActiveFilters,
  type ListingSearchParams,
} from '@/lib/listing-search';
import type { Category, ListingCondition } from '@/lib/types';
import { cn } from '@/lib/utils';

interface FiltersPanelProps {
  basePath: string;
  params: ListingSearchParams;
  categories: Category[];
  /** Hide the category filter when the page is already scoped to one category. */
  hideCategory?: boolean;
}

function FilterLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">{children}</p>
  );
}

export function FiltersPanel({ basePath, params, categories, hideCategory }: FiltersPanelProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const [search, setSearch] = useState(params.search ?? '');
  const [category, setCategory] = useState(params.category ?? '');
  const [location, setLocation] = useState(params.location ?? '');
  const [minPrice, setMinPrice] = useState(params.minPrice ?? '');
  const [maxPrice, setMaxPrice] = useState(params.maxPrice ?? '');
  const [conditions, setConditions] = useState<ListingCondition[]>(params.condition);

  const activeCount = [
    params.search,
    !hideCategory && params.category,
    params.location,
    params.minPrice,
    params.maxPrice,
    params.condition.length > 0,
  ].filter(Boolean).length;

  function navigate(next: Partial<ListingSearchParams>) {
    startTransition(() => {
      router.push(buildHref(basePath, params, { ...next, page: 1 }));
      setOpen(false);
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate({
      search: search.trim() || undefined,
      category: hideCategory ? params.category : category || undefined,
      location: location.trim() || undefined,
      minPrice: minPrice.trim() || undefined,
      maxPrice: maxPrice.trim() || undefined,
      condition: conditions,
    });
  }

  function handleClear() {
    setSearch('');
    setCategory('');
    setLocation('');
    setMinPrice('');
    setMaxPrice('');
    setConditions([]);
    navigate({
      search: undefined,
      category: hideCategory ? params.category : undefined,
      location: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      condition: [],
    });
  }

  function toggleCondition(value: ListingCondition) {
    setConditions((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
  }

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <Button
        variant="secondary"
        className="w-full justify-between lg:hidden"
        aria-expanded={open}
        aria-controls="filters-form"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="inline-flex items-center gap-2">
          <SlidersHorizontal />
          Filters
          {activeCount > 0 && (
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-fg">
              {activeCount}
            </span>
          )}
        </span>
        {open ? <X /> : null}
      </Button>

      <form
        id="filters-form"
        onSubmit={handleSubmit}
        className={cn(
          'mt-3 space-y-6 rounded-2xl border border-line bg-surface p-5 lg:mt-0 lg:block',
          open ? 'block' : 'hidden',
        )}
      >
        <div>
          <FilterLabel>Search</FilterLabel>
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Title or description"
            aria-label="Search listings"
          />
        </div>

        {!hideCategory && (
          <div>
            <FilterLabel>Category</FilterLabel>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Category"
              className="h-11 w-full rounded-xl border border-line bg-subtle px-3 text-sm text-ink focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-focus/30 focus-visible:outline-none"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <FilterLabel>Price (USD)</FilterLabel>
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="Min"
              aria-label="Minimum price"
            />
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="Max"
              aria-label="Maximum price"
            />
          </div>
        </div>

        <fieldset>
          <FilterLabel>Condition</FilterLabel>
          <div className="space-y-2.5">
            {conditionOptions.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-3 text-sm text-ink"
              >
                <input
                  type="checkbox"
                  checked={conditions.includes(option.value)}
                  onChange={() => toggleCondition(option.value)}
                  className="size-4 rounded border-line accent-[var(--primary)]"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <FilterLabel>Location</FilterLabel>
          <Input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="City or country"
            aria-label="Location"
          />
        </div>

        <div className="flex gap-3 pt-1">
          <Button type="submit" className="flex-1" disabled={pending}>
            {pending && <Loader2 className="animate-spin" />}
            Apply
          </Button>
          {(hasActiveFilters(params) || activeCount > 0) && (
            <Button type="button" variant="secondary" onClick={handleClear} disabled={pending}>
              Clear
            </Button>
          )}
        </div>
      </form>
    </aside>
  );
}
