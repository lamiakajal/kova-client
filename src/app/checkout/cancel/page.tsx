import { XCircle } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { serverApiGet } from '@/lib/api-server';
import { requireSession } from '@/lib/session';
import type { Order } from '@/lib/types';

export const metadata: Metadata = { title: 'Payment cancelled', robots: { index: false } };

export default async function CheckoutCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const [, { order: orderId }] = await Promise.all([requireSession(), searchParams]);

  const order =
    orderId && /^[a-f\d]{24}$/i.test(orderId)
      ? await serverApiGet<Order>(`/orders/${orderId}`).catch(() => null)
      : null;

  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-xl text-center">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-danger-soft text-danger">
          <XCircle className="size-6" />
        </span>
        <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Payment cancelled
        </h1>
        <p className="mt-4 text-muted">
          You were not charged. Your order is saved, so you can finish checking out whenever you are
          ready.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {order && (
            <Link href={`/checkout/${order.listing.id}`} className={buttonVariants({ size: 'lg' })}>
              Try again
            </Link>
          )}
          <Link href="/listings" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            Back to listings
          </Link>
        </div>
      </Container>
    </section>
  );
}
