import { ShoppingBag } from 'lucide-react';
import type { Metadata } from 'next';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { OrderFilters, paymentStatusOptions } from '@/components/dashboard/order-filters';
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
  searchParams: Promise<{
    status?: string;
    page?: string;
    search?: string;
    paymentStatus?: string;
    from?: string;
    to?: string;
  }>;
}) {
  await requireRole('admin');
  const raw = await searchParams;
  const { status, page } = raw;
  const isDate = (value?: string) =>
    value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
  const search = raw.search?.trim().slice(0, 100) || undefined;
  const paymentStatus = paymentStatusOptions.find((option) => option === raw.paymentStatus);
  const from = isDate(raw.from);
  const to = isDate(raw.to);
  const currentStatus = tabs.some((tab) => tab.value === status) ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (currentStatus) query.set('status', currentStatus);
  if (search) query.set('search', search);
  if (paymentStatus) query.set('paymentStatus', paymentStatus);
  if (from) query.set('from', from);
  if (to) query.set('to', to);
  const filtered = Boolean(search || paymentStatus || from || to);
  const { items, pagination } = await serverApiGet<PaginatedOrders>(`/admin/orders?${query}`);

  return (
    <div>
      <PageHeader
        title="Manage orders"
        description="All orders across the marketplace, with refunds."
      />
      <StatusTabs basePath="/dashboard/admin/orders" current={currentStatus} tabs={tabs} />
      <OrderFilters
        basePath="/dashboard/admin/orders"
        status={currentStatus}
        search={search}
        paymentStatus={paymentStatus}
        from={from}
        to={to}
      />

      {items.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title={filtered ? 'No orders match these filters' : 'No orders yet'}
          description={
            filtered
              ? 'Try a different search or widen the date range.'
              : 'Orders placed by buyers will appear here.'
          }
        />
      ) : (
        <>
          <OrdersTable orders={items} viewer="admin" detailBase="/dashboard/admin/orders" />
          <ListPagination
            basePath="/dashboard/admin/orders"
            page={pagination.page}
            totalPages={pagination.totalPages}
            query={{ status: currentStatus, search, paymentStatus, from, to }}
          />
        </>
      )}
    </div>
  );
}
