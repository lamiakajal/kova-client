import { PackageOpen, Plus } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { SellerListingsTable } from '@/components/seller/seller-listings-table';
import { buttonVariants } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { requireApprovedSeller } from '@/lib/session';
import type { PaginatedListings } from '@/lib/types';

export const metadata: Metadata = { title: 'My listings' };

const tabs = [
  { value: '', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'sold', label: 'Sold' },
];

export default async function SellerListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireApprovedSeller();
  const { status, page } = await searchParams;
  const currentStatus = tabs.some((tab) => tab.value === status) ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (currentStatus) query.set('status', currentStatus);
  const { items, pagination } = await serverApiGet<PaginatedListings>(`/seller/listings?${query}`);

  return (
    <div>
      <PageHeader
        title="My listings"
        description="Everything you have listed, with its review status and views."
        action={
          <Link href="/dashboard/seller/listings/create" className={buttonVariants({ size: 'md' })}>
            <Plus />
            Create listing
          </Link>
        }
      />

      <StatusTabs basePath="/dashboard/seller/listings" current={currentStatus} tabs={tabs} />

      {items.length === 0 ? (
        <EmptyState
          icon={PackageOpen}
          title={currentStatus ? `No ${currentStatus} listings` : 'You have no listings yet'}
          description="Create your first listing and it will go live once an administrator approves it."
          action={
            <Link
              href="/dashboard/seller/listings/create"
              className={buttonVariants({ size: 'md' })}
            >
              Create listing
            </Link>
          }
        />
      ) : (
        <>
          <SellerListingsTable listings={items} />
          <ListPagination
            basePath="/dashboard/seller/listings"
            page={pagination.page}
            totalPages={pagination.totalPages}
            query={{ status: currentStatus }}
          />
        </>
      )}
    </div>
  );
}
