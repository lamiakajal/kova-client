import { Store, UserCheck } from 'lucide-react';
import Link from 'next/link';
import { AccountsTable } from '@/components/admin/accounts-table';
import type { Metadata } from 'next';
import { ApplicationsTable } from '@/components/admin/applications-table';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { Account, AdminApplication } from '@/lib/types';
import { cn } from '@/lib/utils';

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
  searchParams: Promise<{ status?: string; page?: string; view?: string }>;
}) {
  await requireRole('admin');
  const { status, page, view } = await searchParams;
  const accountsView = view === 'accounts';
  const currentStatus = status && statuses.includes(status) ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  if (accountsView) {
    const accountQuery = new URLSearchParams({ page: String(pageNumber), role: 'seller' });
    if (currentStatus) accountQuery.set('sellerStatus', currentStatus);
    const accounts = await serverApiGet<{
      items: Account[];
      pagination: { page: number; totalPages: number };
    }>(`/admin/users?${accountQuery}`);

    return (
      <div>
        <Header active="accounts" />
        <StatusTabs
          basePath="/dashboard/admin/sellers?view=accounts"
          current={currentStatus}
          tabs={[
            { value: '', label: 'All sellers' },
            { value: 'pending', label: 'Pending' },
            { value: 'approved', label: 'Approved' },
            { value: 'rejected', label: 'Rejected' },
          ]}
        />
        {accounts.items.length === 0 ? (
          <EmptyState
            icon={Store}
            title="No sellers here"
            description="Seller accounts will appear in this list."
          />
        ) : (
          <>
            <AccountsTable accounts={accounts.items} mode="sellers" />
            <ListPagination
              basePath="/dashboard/admin/sellers"
              page={accounts.pagination.page}
              totalPages={accounts.pagination.totalPages}
              query={{ view: 'accounts', status: currentStatus }}
            />
          </>
        )}
      </div>
    );
  }

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (currentStatus) query.set('status', currentStatus);
  const data = await serverApiGet<ApplicationsResponse>(`/admin/seller-applications?${query}`);

  const total = data.counts.pending + data.counts.approved + data.counts.rejected;

  return (
    <div>
      <Header />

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

function Header({ active = 'applications' }: { active?: 'applications' | 'accounts' }) {
  const tab = (label: string, href: string, isActive: boolean) => (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors',
        isActive ? 'bg-primary text-primary-fg' : 'text-muted hover:bg-subtle hover:text-ink',
      )}
    >
      {label}
    </Link>
  );

  return (
    <>
      <PageHeader title="Sellers" description="Review applications and manage seller accounts." />
      <div className="mb-6 inline-flex gap-1 rounded-full border border-line bg-surface p-1">
        {tab('Applications', '/dashboard/admin/sellers', active === 'applications')}
        {tab('Seller accounts', '/dashboard/admin/sellers?view=accounts', active === 'accounts')}
      </div>
    </>
  );
}
