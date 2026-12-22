'use client';

import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { ListingGrid } from '@/components/listings/listing-grid';
import { Button, buttonVariants } from '@/components/ui/button';
import { apiFetch } from '@/lib/api-client';
import type { PaginatedListings } from '@/lib/types';

const PAGE_SIZE = 8;

/** Reveals more listings under the featured grid, one page at a time. */
export function MoreListings({ excludeIds }: { excludeIds: string[] }) {
  const [items, setItems] = useState<PaginatedListings['items']>([]);
  const [nextPage, setNextPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function loadMore() {
    setLoading(true);
    setFailed(false);
    try {
      const data = await apiFetch<PaginatedListings>(
        `/listings?sort=popular&limit=${PAGE_SIZE}&page=${nextPage}`,
        { auth: false },
      );
      const seen = new Set([...excludeIds, ...items.map((item) => item.id)]);
      setItems((current) => [...current, ...data.items.filter((item) => !seen.has(item.id))]);
      setNextPage(nextPage + 1);
      setHasMore(nextPage < data.pagination.totalPages);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {items.length > 0 && <ListingGrid listings={items} className="mt-5" />}

      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        {hasMore ? (
          <Button variant="secondary" size="lg" onClick={loadMore} disabled={loading}>
            {loading && <Loader2 className="animate-spin" />}
            {loading ? 'Loading' : 'Show more listings'}
          </Button>
        ) : (
          <>
            <p className="text-sm text-muted">You have seen every listing for now.</p>
            <Link href="/listings" className={buttonVariants({ variant: 'secondary' })}>
              Browse with filters
            </Link>
          </>
        )}
        {failed && (
          <p role="alert" className="text-sm text-danger">
            Could not load more listings. Please try again.
          </p>
        )}
      </div>
    </div>
  );
}
