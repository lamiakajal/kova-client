import { Search } from 'lucide-react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/dashboard/page-header';
import { PaymentsView } from '@/components/payments/payments-view';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { TransactionsResponse } from '@/lib/types';

export const metadata: Metadata = { title: 'Transactions' };

const statuses = ['paid', 'pending', 'failed', 'refunded'];

export default async function AdminTransactionsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}) {
  await requireRole('admin');
  const { status, search, page } = await searchParams;
  const current = status && statuses.includes(status) ? status : undefined;
  const term = search?.trim() || undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (current) query.set('status', current);
  if (term) query.set('search', term);
  const data = await serverApiGet<TransactionsResponse>(`/admin/transactions?${query}`);

  return (
    <div>
      <PageHeader
        title="Transactions"
        description="Every payment on the platform and the revenue it represents."
      />

      <form action="/dashboard/admin/transactions" className="mb-5 flex max-w-md gap-3">
        {current && <input type="hidden" name="status" value={current} />}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
          <Input
            name="search"
            defaultValue={term}
            placeholder="Transaction ID or item"
            className="pl-10"
          />
        </div>
        <Button type="submit" variant="secondary">
          Search
        </Button>
      </form>

      <PaymentsView
        data={data}
        basePath="/dashboard/admin/transactions"
        status={current}
        perspective="admin"
        orderBase="/dashboard/admin/orders"
        extraQuery={{ search: term }}
        labels={{ paid: 'Revenue (paid)', refunded: 'Refunded' }}
      />
    </div>
  );
}
