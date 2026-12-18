import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/dashboard/page-header';
import { OrderDetails } from '@/components/orders/order-details';
import { shortOrderId } from '@/components/orders/orders-table';
import { ApiError } from '@/lib/api-error';
import { serverApiGet } from '@/lib/api-server';
import { requireApprovedSeller } from '@/lib/session';
import type { Order } from '@/lib/types';

export const metadata: Metadata = { title: 'Order details' };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  await requireApprovedSeller();
  const { id } = await params;

  const order = await serverApiGet<Order>(`/orders/${encodeURIComponent(id)}`).catch((error) => {
    if (error instanceof ApiError && [400, 404].includes(error.status)) notFound();
    throw error;
  });

  return (
    <div>
      <Link
        href="/dashboard/seller/sales"
        className="mb-4 inline-block text-sm text-muted hover:text-ink"
      >
        &larr; Back to my sales
      </Link>
      <PageHeader
        title={`Order ${shortOrderId(order.id)}`}
        description="Track payment, shipping and delivery."
      />
      <OrderDetails order={order} viewer="seller" />
    </div>
  );
}
