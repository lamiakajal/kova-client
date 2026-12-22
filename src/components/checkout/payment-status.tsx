'use client';

import { CheckCircle2, Clock, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { buttonVariants } from '@/components/ui/button';
import { showSuccess } from '@/components/feedback/success-modal';
import { apiFetch } from '@/lib/api-client';

type Phase = 'checking' | 'paid' | 'pending';

const MAX_ATTEMPTS = 6;
const RETRY_DELAY = 2000;

/** Asks the server to verify the payment with Stripe, retrying briefly while it settles. */
export function PaymentStatus({ orderId, ordersHref }: { orderId: string; ordersHref: string }) {
  const [phase, setPhase] = useState<Phase>('checking');

  useEffect(() => {
    let cancelled = false;

    async function verify(attempt: number) {
      try {
        const result = await apiFetch<{ paymentStatus: string }>(`/orders/${orderId}/confirm`, {
          method: 'POST',
        });
        if (cancelled) return;
        if (result.paymentStatus === 'paid') {
          setPhase('paid');
          showSuccess({
            title: 'Payment successful',
            message: 'Your order is confirmed and the seller has been notified.',
            ctaLabel: 'View order',
            href: `${ordersHref}/${orderId}`,
          });
          return;
        }
      } catch {
        // Fall through and retry; the webhook may still confirm the payment.
      }

      if (cancelled) return;
      if (attempt + 1 >= MAX_ATTEMPTS) {
        setPhase('pending');
        return;
      }
      window.setTimeout(() => void verify(attempt + 1), RETRY_DELAY);
    }

    void verify(0);
    return () => {
      cancelled = true;
    };
  }, [orderId, ordersHref]);

  if (phase === 'checking') {
    return (
      <div className="text-center">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-subtle text-muted">
          <Loader2 className="size-6 animate-spin" />
        </span>
        <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Confirming your payment
        </h1>
        <p className="mt-4 text-muted">This only takes a moment. Please do not close this page.</p>
      </div>
    );
  }

  if (phase === 'paid') {
    return (
      <div className="text-center">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="size-6" />
        </span>
        <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Payment successful
        </h1>
        <p className="mt-4 text-muted">
          Your order is confirmed and the seller has been notified. You can follow its progress from
          your dashboard.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={`${ordersHref}/${orderId}`} className={buttonVariants({ size: 'lg' })}>
            View order
          </Link>
          <Link href="/listings" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            Keep browsing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center">
      <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-pending-soft text-pending">
        <Clock className="size-6" />
      </span>
      <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        Still processing
      </h1>
      <p className="mt-4 text-muted">
        We have not received confirmation from the bank yet. Your order will update automatically
        once the payment settles, and you will get a notification.
      </p>
      <div className="mt-8 flex justify-center">
        <Link href={ordersHref} className={buttonVariants({ size: 'lg' })}>
          Go to my orders
        </Link>
      </div>
    </div>
  );
}
