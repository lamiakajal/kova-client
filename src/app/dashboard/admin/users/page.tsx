import { Search, Users } from 'lucide-react';
import type { Metadata } from 'next';
import { AccountsTable } from '@/components/admin/accounts-table';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { Account } from '@/lib/types';

export const metadata: Metadata = { title: 'Manage users' };

interface AccountsResponse {
  items: Account[];
  pagination: { page: number; totalPages: number; total: number };
}

const filters = ['user', 'banned'];

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}) {
  await requireRole('admin');
  const { status, search, page } = await searchParams;
  const current = status && filters.includes(status) ? status : undefined;
  const term = search?.trim() || undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber), role: 'user' });
  if (current === 'banned') query.set('banned', 'true');
  if (term) query.set('search', term);
  const data = await serverApiGet<AccountsResponse>(`/admin/users?${query}`);

  return (
    <div>
      <PageHeader
        title="Manage users"
        description="Buyer accounts. Search, review activity, ban or promote."
      />

      <form action="/dashboard/admin/users" className="mb-5 flex max-w-md gap-3">
        {current && <input type="hidden" name="status" value={current} />}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
          <Input
            name="search"
            defaultValue={term}
            placeholder="Search by name or email"
            className="pl-10"
          />
        </div>
        <Button type="submit" variant="secondary">
          Search
        </Button>
      </form>

      <StatusTabs
        basePath="/dashboard/admin/users"
        current={current}
        tabs={[
          { value: '', label: 'All users' },
          { value: 'banned', label: 'Banned' },
        ]}
      />

      {data.items.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No users found"
          description="Try a different search or filter."
        />
      ) : (
        <>
          <AccountsTable accounts={data.items} mode="users" />
          <ListPagination
            basePath="/dashboard/admin/users"
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            query={{ status: current, search: term }}
          />
        </>
      )}
    </div>
  );
}
