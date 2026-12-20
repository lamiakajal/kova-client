import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Logo } from '@/components/brand/logo';
import { PrintButton } from '@/components/orders/print-button';
import { shortOrderId } from '@/components/orders/orders-table';
import { StatusBadge } from '@/components/ui/badge';
import { Container } from '@/components/ui/container';
import { ApiError } from '@/lib/api-error';
import { serverApiGet } from '@/lib/api-server';
import { formatDateTime, formatMoney } from '@/lib/format';
import { requireSession } from '@/lib/session';
import type { Order } from '@/lib/types';

export const metadata: Metadata = { title: 'Receipt', robots: { index: false } };

export default async function ReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireSession();

  const order = await serverApiGet<Order>(`/orders/${encodeURIComponent(id)}`).catch((error) => {
    if (error instanceof ApiError && [400, 404].includes(error.status)) notFound();
    throw error;
  });

  // Receipts exist only for payments that actually happened.
  if (order.paymentStatus !== 'paid' && order.paymentStatus !== 'refunded') notFound();

  const paidAt = order.timeline.find((entry) => entry.status === 'paid')?.at ?? order.createdAt;
  const address = order.shippingAddress;

  return (
    <Container className="max-w-3xl py-10 print:max-w-none print:py-0">
      <div className="mb-6 flex justify-end print:hidden">
        <PrintButton />
      </div>

      <article className="rounded-2xl border border-line bg-surface p-8 sm:p-12 print:border-0 print:p-0">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-8">
          <Logo showWordmark />
          <div className="text-right">
            <p className="font-serif text-3xl tracking-tight text-ink">Receipt</p>
            <p className="mt-1 text-sm text-muted">{shortOrderId(order.id)}</p>
          </div>
        </header>

        <dl className="grid gap-6 py-8 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Date paid</dt>
            <dd className="mt-1 font-medium text-ink">{formatDateTime(paidAt)}</dd>
          </div>
          <div>
            <dt className="text-muted">Transaction</dt>
            <dd className="mt-1 font-mono text-xs text-ink">
              {order.payment?.transactionId ?? 'Not available'}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Payment method</dt>
            <dd className="mt-1 font-medium text-ink capitalize">
              {order.payment?.method ?? 'card'}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Payment status</dt>
            <dd className="mt-1">
              <StatusBadge status={order.paymentStatus} />
            </dd>
          </div>
          {order.buyer && (
            <div>
              <dt className="text-muted">Billed to</dt>
              <dd className="mt-1 font-medium text-ink">{order.buyer.name}</dd>
            </div>
          )}
          {order.seller && (
            <div>
              <dt className="text-muted">Sold by</dt>
              <dd className="mt-1 font-medium text-ink">
                {order.seller.businessName ?? order.seller.name}
              </dd>
            </div>
          )}
        </dl>

        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-y border-line text-xs tracking-wide text-muted uppercase">
              <th className="py-3 font-semibold">Item</th>
              <th className="py-3 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              <td className="py-4 pr-4 text-ink">{order.listing.title}</td>
              <td className="py-4 text-right text-ink">{formatMoney(order.amount)}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td className="pt-5 text-base font-semibold text-ink">
                Total ({order.currency.toUpperCase()})
              </td>
              <td className="pt-5 text-right text-base font-semibold text-ink">
                {formatMoney(order.amount)}
              </td>
            </tr>
          </tfoot>
        </table>

        {address && (
          <section className="mt-10 border-t border-line pt-8">
            <h2 className="text-sm text-muted">Shipping address</h2>
            <address className="mt-2 space-y-0.5 text-sm text-ink not-italic">
              <p className="font-medium">{address.fullName}</p>
              <p>{address.line1}</p>
              {address.line2 && <p>{address.line2}</p>}
              <p>
                {address.city}
                {address.state ? `, ${address.state}` : ''} {address.postalCode}
              </p>
              <p>{address.country}</p>
            </address>
          </section>
        )}

        <p className="mt-10 text-xs text-muted">
          Thank you for shopping on Kova. This receipt was generated automatically and is valid
          without a signature.
        </p>
      </article>
    </Container>
  );
}
