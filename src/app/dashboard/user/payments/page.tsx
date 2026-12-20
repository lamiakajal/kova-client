import type { Metadata } from 'next';
import { PageHeader } from '@/components/dashboard/page-header';
import { PaymentsView } from '@/components/payments/payments-view';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { TransactionsResponse } from '@/lib/types';

export const metadata: Metadata = { title: 'Payments' };

const statuses = ['paid', 'pending', 'failed', 'refunded'];

export default async function PaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireRole('user');
  const { status, page } = await searchParams;
  const current = status && statuses.includes(status) ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber), as: 'buyer' });
  if (current) query.set('status', current);
  const data = await serverApiGet<TransactionsResponse>(`/payments/mine?${query}`);

  return (
    <div>
      <PageHeader title="Payments" description="Your payment history across all orders." />
      <PaymentsView
        data={data}
        basePath="/dashboard/user/payments"
        status={current}
        perspective="buyer"
        orderBase="/dashboard/user/orders"
        labels={{ paid: 'Total paid', refunded: 'Refunded to you' }}
      />
    </div>
  );
}
