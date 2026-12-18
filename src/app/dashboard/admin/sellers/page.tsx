import { UserCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { ApplicationsTable } from '@/components/admin/applications-table';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { AdminApplication } from '@/lib/types';

export const metadata: Metadata = { title: 'Seller applications' };

interface ApplicationsResponse {
  items: AdminApplication[];
  pagination: { page: number; totalPages: number; total: number };
  counts: { pending: number; approved: number; rejected: number };
}

const statuses = ['pending', 'approved', 'rejected'];

export default async function AdminSellersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireRole('admin');
  const { status, page } = await searchParams;
  const currentStatus = status && statuses.includes(status) ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (currentStatus) query.set('status', currentStatus);
  const data = await serverApiGet<ApplicationsResponse>(`/admin/seller-applications?${query}`);

  const total = data.counts.pending + data.counts.approved + data.counts.rejected;

  return (
    <div>
      <PageHeader
        title="Seller applications"
        description="Review applications from people who want to sell on Kova."
      />

      <StatusTabs
        basePath="/dashboard/admin/sellers"
        current={currentStatus}
        tabs={[
          { value: '', label: 'All', count: total },
          { value: 'pending', label: 'Pending', count: data.counts.pending },
          { value: 'approved', label: 'Approved', count: data.counts.approved },
          { value: 'rejected', label: 'Rejected', count: data.counts.rejected },
        ]}
      />

      {data.items.length === 0 ? (
        <EmptyState
          icon={UserCheck}
          title="No applications here"
          description="New seller applications will appear in this list."
        />
      ) : (
        <>
          <ApplicationsTable applications={data.items} />
          <ListPagination
            basePath="/dashboard/admin/sellers"
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            query={{ status: currentStatus }}
          />
        </>
      )}
    </div>
  );
}
