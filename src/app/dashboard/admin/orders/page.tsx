import { ShoppingBag } from 'lucide-react';
import type { Metadata } from 'next';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { OrdersTable } from '@/components/orders/orders-table';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { PaginatedOrders } from '@/lib/types';

export const metadata: Metadata = { title: 'Manage orders' };

const tabs = [
  { value: '', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'refunded', label: 'Refunded' },
];

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireRole('admin');
  const { status, page } = await searchParams;
  const currentStatus = tabs.some((tab) => tab.value === status) ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (currentStatus) query.set('status', currentStatus);
  const { items, pagination } = await serverApiGet<PaginatedOrders>(`/admin/orders?${query}`);

  return (
    <div>
      <PageHeader
        title="Manage orders"
        description="All orders across the marketplace, with refunds."
      />
      <StatusTabs basePath="/dashboard/admin/orders" current={currentStatus} tabs={tabs} />

      {items.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No orders yet"
          description="Orders placed by buyers will appear here."
        />
      ) : (
        <>
          <OrdersTable orders={items} viewer="admin" detailBase="/dashboard/admin/orders" />
          <ListPagination
            basePath="/dashboard/admin/orders"
            page={pagination.page}
            totalPages={pagination.totalPages}
            query={{ status: currentStatus }}
          />
        </>
      )}
    </div>
  );
}
