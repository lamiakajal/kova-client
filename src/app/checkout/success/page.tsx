import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PaymentStatus } from '@/components/checkout/payment-status';
import { Container } from '@/components/ui/container';
import { requireSession } from '@/lib/session';

export const metadata: Metadata = { title: 'Payment', robots: { index: false } };

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const [session, { order }] = await Promise.all([requireSession(), searchParams]);
  if (!order || !/^[a-f\d]{24}$/i.test(order)) notFound();

  const ordersHref =
    session.user.role === 'seller' ? '/dashboard/seller/purchases' : '/dashboard/user/orders';

  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-xl">
        <PaymentStatus orderId={order} ordersHref={ordersHref} />
      </Container>
    </section>
  );
}
