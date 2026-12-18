import { ClipboardList, Search } from 'lucide-react';
import type { Metadata } from 'next';
import { AdminListingsTable } from '@/components/admin/admin-listings-table';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { PaginatedListings } from '@/lib/types';

export const metadata: Metadata = { title: 'Manage listings' };

type ListingsResponse = PaginatedListings & { counts: Record<string, number> };

const statuses = ['pending', 'approved', 'rejected', 'sold'];

export default async function AdminListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}) {
  await requireRole('admin');
  const { status, search, page } = await searchParams;
  const currentStatus = status && statuses.includes(status) ? status : undefined;
  const term = search?.trim() || undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (currentStatus) query.set('status', currentStatus);
  if (term) query.set('search', term);
  const data = await serverApiGet<ListingsResponse>(`/admin/listings?${query}`);

  const count = (key: string) => data.counts[key] ?? 0;
  const total = Object.values(data.counts).reduce((sum, value) => sum + value, 0);

  return (
    <div>
      <PageHeader
        title="Manage listings"
        description="Approve new listings, reject unsuitable ones and choose what is featured."
      />

      <form action="/dashboard/admin/listings" className="mb-5 flex max-w-md gap-3">
        {currentStatus && <input type="hidden" name="status" value={currentStatus} />}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
          <Input
            name="search"
            defaultValue={term}
            placeholder="Search by title or description"
            aria-label="Search listings"
            className="pl-10"
          />
        </div>
        <Button type="submit" variant="secondary">
          Search
        </Button>
      </form>

      <StatusTabs
        basePath="/dashboard/admin/listings"
        current={currentStatus}
        tabs={[
          { value: '', label: 'All', count: total },
          { value: 'pending', label: 'Pending', count: count('pending') },
          { value: 'approved', label: 'Approved', count: count('approved') },
          { value: 'rejected', label: 'Rejected', count: count('rejected') },
          { value: 'sold', label: 'Sold', count: count('sold') },
        ]}
      />

      {data.items.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No listings found"
          description="Try a different status or search term."
        />
      ) : (
        <>
          <AdminListingsTable listings={data.items} />
          <ListPagination
            basePath="/dashboard/admin/listings"
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            query={{ status: currentStatus, search: term }}
          />
        </>
      )}
    </div>
  );
}
