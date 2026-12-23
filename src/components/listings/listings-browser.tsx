import { PackageSearch, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { getCategories, searchListings } from '@/lib/data';
import { hasActiveFilters, type ListingSearchParams } from '@/lib/listing-search';
import { ActiveFilters } from './active-filters';
import { FiltersPanel } from './filters-panel';
import { ListingGrid } from './listing-grid';
import { Pagination } from './pagination';
import { SortSelect } from './sort-select';

interface ListingsBrowserProps {
  basePath: string;
  params: ListingSearchParams;
  hideCategoryFilter?: boolean;
}

const browserGrid = 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3';

/** Filters, sorting, results and pagination, shared by the browse and category pages. */
export async function ListingsBrowser({
  basePath,
  params,
  hideCategoryFilter,
}: ListingsBrowserProps) {
  const [resultsOutcome, categoriesOutcome] = await Promise.allSettled([
    searchListings(params),
    getCategories(),
  ]);

  const categories = categoriesOutcome.status === 'fulfilled' ? categoriesOutcome.value : [];
  // On a category page the category lives in the path, so keep it out of generated links.
  const linkParams = hideCategoryFilter ? { ...params, category: undefined } : params;
  const filterKey = JSON.stringify(linkParams);

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr] xl:grid-cols-[19rem_1fr]">
      <FiltersPanel
        key={filterKey}
        basePath={basePath}
        params={linkParams}
        categories={categories}
        hideCategory={hideCategoryFilter}
      />

      <div className="min-w-0">
        {resultsOutcome.status === 'rejected' ? (
          <EmptyState
            icon={RefreshCw}
            title="We could not load listings"
            description="The marketplace is temporarily unavailable. Please try again in a moment."
            action={
              <Link href={basePath} className={buttonVariants({ variant: 'secondary' })}>
                Try again
              </Link>
            }
          />
        ) : (
          <>
            <ActiveFilters basePath={basePath} params={linkParams} categories={categories} />
            <Results basePath={basePath} params={linkParams} data={resultsOutcome.value} />
          </>
        )}
      </div>
    </div>
  );
}

function Results({
  basePath,
  params,
  data,
}: {
  basePath: string;
  params: ListingSearchParams;
  data: Awaited<ReturnType<typeof searchListings>>;
}) {
  const { items, pagination } = data;

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted" aria-live="polite">
          {pagination.total === 0
            ? 'No listings found'
            : `${pagination.total} ${pagination.total === 1 ? 'listing' : 'listings'}`}
          {pagination.totalPages > 1 && ` · Page ${pagination.page} of ${pagination.totalPages}`}
        </p>
        <SortSelect basePath={basePath} params={params} />
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={PackageSearch}
          title="No listings match your search"
          description={
            hasActiveFilters(params)
              ? 'Try removing a filter or searching with different words.'
              : 'New listings are added regularly. Check back soon.'
          }
          action={
            hasActiveFilters(params) ? (
              <Link href={basePath} className={buttonVariants({ variant: 'secondary' })}>
                Clear filters
              </Link>
            ) : undefined
          }
        />
      ) : (
        <>
          <ListingGrid listings={items} columns={browserGrid} />
          <Pagination basePath={basePath} params={params} totalPages={pagination.totalPages} />
        </>
      )}
    </>
  );
}
