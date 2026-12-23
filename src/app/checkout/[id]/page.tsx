import { ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { CheckoutForm } from '@/components/checkout/checkout-form';
import { ConditionBadge } from '@/components/listings/condition-badge';
import { ListingImage } from '@/components/listings/listing-image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { ApiError } from '@/lib/api-error';
import { getListing } from '@/lib/data';
import { formatMoney } from '@/lib/format';
import { requireSession } from '@/lib/session';
import type { Listing } from '@/lib/types';

export const metadata: Metadata = { title: 'Checkout', robots: { index: false } };

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await requireSession();

  if (session.user.role === 'admin') redirect(`/listings/${id}`);

  const listing: Listing = await getListing(id).catch((error) => {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    throw error;
  });

  if (listing.seller?.id === session.user.id) redirect(`/listings/${id}`);

  return (
    <Container className="max-w-6xl py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href={`/listings/${listing.id}`} className="hover:text-ink">
          &larr; Back to listing
        </Link>
      </nav>

      <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">Checkout</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <Card>
          <CardHeader>
            <CardTitle>Shipping details</CardTitle>
          </CardHeader>
          <CardContent>
            <CheckoutForm
              listingId={listing.id}
              defaultName={session.user.name}
              defaultPhone={session.user.phone}
              defaultAddress={session.user.address}
            />
          </CardContent>
        </Card>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card>
            <CardHeader>
              <CardTitle>Order summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-line bg-subtle">
                  <ListingImage src={listing.images[0]} alt={listing.title} sizes="80px" />
                </div>
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-medium text-ink">{listing.title}</p>
                  <p className="mt-1 text-xs text-muted">{listing.location}</p>
                  <ConditionBadge condition={listing.condition} className="mt-2" />
                </div>
              </div>

              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Item</dt>
                  <dd className="text-ink">{formatMoney(listing.price)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
                  <dt className="text-ink">Total</dt>
                  <dd className="text-ink">{formatMoney(listing.price)}</dd>
                </div>
              </dl>

              <p className="mt-5 flex items-start gap-2 text-xs text-muted">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" />
                The total is confirmed on our servers when you pay.
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </Container>
  );
}
