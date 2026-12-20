import type { Metadata } from 'next';
import { PageHeader } from '@/components/dashboard/page-header';
import { PaymentsView } from '@/components/payments/payments-view';
import { serverApiGet } from '@/lib/api-server';
import { requireApprovedSeller } from '@/lib/session';
import type { TransactionsResponse } from '@/lib/types';

export const metadata: Metadata = { title: 'Payments received' };

const statuses = ['paid', 'pending', 'failed', 'refunded'];

export default async function PaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireApprovedSeller();
  const { status, page } = await searchParams;
  const current = status && statuses.includes(status) ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber), as: 'seller' });
  if (current) query.set('status', current);
  const data = await serverApiGet<TransactionsResponse>(`/payments/mine?${query}`);

  return (
    <div>
      <PageHeader title="Payments received" description="Payments from buyers for your sales." />
      <PaymentsView
        data={data}
        basePath="/dashboard/seller/payments"
        status={current}
        perspective="seller"
        orderBase="/dashboard/seller/sales"
        labels={{ paid: 'Received', refunded: 'Refunded to buyers' }}
      />
    </div>
  );
}
