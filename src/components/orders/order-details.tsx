import Link from 'next/link';
import { Receipt } from 'lucide-react';
import { ListingImage } from '@/components/listings/listing-image';
import { StatusBadge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateTime, formatMoney } from '@/lib/format';
import type { Order } from '@/lib/types';
import { CancelOrderButton, DeliverButton, RefundButton, ShipButton } from './order-actions';
import { ReviewCard } from '@/components/reviews/review-card';
import { ReviewDialog } from '@/components/reviews/review-dialog';
import { OrderTimeline } from './order-timeline';
import { shortOrderId, type OrderViewer } from './orders-table';

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right text-ink">{children}</dd>
    </div>
  );
}

export function OrderDetails({ order, viewer }: { order: Order; viewer: OrderViewer }) {
  const address = order.shippingAddress;
  const unpaid = order.status === 'pending' && order.paymentStatus === 'unpaid';

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6">
        <Card>
          <CardContent className="pt-5 sm:pt-6">
            <div className="flex gap-4">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-xl border border-line bg-subtle">
                <ListingImage
                  src={order.listing.image ?? undefined}
                  alt={order.listing.title}
                  sizes="96px"
                />
              </div>
              <div className="min-w-0">
                <Link
                  href={`/listings/${order.listing.id}`}
                  className="font-medium text-ink hover:underline"
                >
                  {order.listing.title}
                </Link>
                <p className="mt-1 text-sm text-muted">{order.listing.location}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StatusBadge status={order.status} />
                  <StatusBadge status={order.paymentStatus} />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
              {(order.paymentStatus === 'paid' || order.paymentStatus === 'refunded') && (
                <Link
                  href={`/receipt/${order.id}`}
                  target="_blank"
                  className={buttonVariants({ variant: 'secondary', size: 'md' })}
                >
                  <Receipt />
                  Receipt
                </Link>
              )}
              {viewer === 'seller' && order.status === 'confirmed' && (
                <ShipButton orderId={order.id} />
              )}
              {viewer === 'buyer' && order.status === 'shipped' && (
                <DeliverButton orderId={order.id} />
              )}
              {viewer === 'buyer' && unpaid && (
                <>
                  <Link
                    href={`/checkout/${order.listing.id}`}
                    className={buttonVariants({ size: 'md' })}
                  >
                    Continue to payment
                  </Link>
                  <CancelOrderButton orderId={order.id} />
                </>
              )}
              {viewer === 'admin' &&
                order.paymentStatus === 'paid' &&
                order.status !== 'refunded' && <RefundButton orderId={order.id} />}
              {!(
                (viewer === 'seller' && order.status === 'confirmed') ||
                (viewer === 'buyer' && (order.status === 'shipped' || unpaid)) ||
                (viewer === 'admin' &&
                  order.paymentStatus === 'paid' &&
                  order.status !== 'refunded')
              ) && <p className="text-sm text-muted">No actions are needed right now.</p>}
            </div>
          </CardContent>
        </Card>

        {viewer === 'buyer' && order.status === 'delivered' && (
          <Card>
            <CardHeader>
              <CardTitle>Your review</CardTitle>
            </CardHeader>
            <CardContent>
              {order.review ? (
                <ReviewCard
                  rating={order.review.rating}
                  comment={order.review.comment}
                  date={order.review.createdAt}
                />
              ) : (
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-muted">
                    How did it go? Your review helps other buyers shop with confidence.
                  </p>
                  <ReviewDialog
                    orderId={order.id}
                    sellerName={order.seller?.businessName ?? order.seller?.name ?? 'the seller'}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Order timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <OrderTimeline timeline={order.timeline} />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="divide-y divide-line">
              <Row label="Order">{shortOrderId(order.id)}</Row>
              <Row label="Placed">{formatDateTime(order.createdAt)}</Row>
              <Row label="Total">
                <span className="font-semibold">{formatMoney(order.amount)}</span>
              </Row>
              {order.payment && (
                <>
                  <Row label="Transaction">
                    <span className="font-mono text-xs">{order.payment.transactionId}</span>
                  </Row>
                  <Row label="Method">
                    <span className="capitalize">{order.payment.method ?? 'card'}</span>
                  </Row>
                </>
              )}
              {viewer !== 'buyer' && order.buyer && <Row label="Buyer">{order.buyer.name}</Row>}
              {viewer !== 'seller' && order.seller && (
                <Row label="Seller">{order.seller.businessName ?? order.seller.name}</Row>
              )}
            </dl>
          </CardContent>
        </Card>

        {address && (
          <Card>
            <CardHeader>
              <CardTitle>Shipping address</CardTitle>
            </CardHeader>
            <CardContent>
              <address className="space-y-0.5 text-sm text-ink not-italic">
                <p className="font-medium">{address.fullName}</p>
                <p>{address.line1}</p>
                {address.line2 && <p>{address.line2}</p>}
                <p>
                  {address.city}
                  {address.state ? `, ${address.state}` : ''} {address.postalCode}
                </p>
                <p>{address.country}</p>
                <p className="pt-2 text-muted">{address.phone}</p>
              </address>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
