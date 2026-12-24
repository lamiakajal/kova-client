import { Heart, ShoppingBag, Wallet } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/dashboard/page-header';
import { OrdersTable } from '@/components/orders/orders-table';
import { ReviewCard } from '@/components/reviews/review-card';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { formatMoney } from '@/lib/format';
import { requireRole } from '@/lib/session';
import type { BuyerOverview } from '@/lib/types';

export const metadata: Metadata = { title: 'Buyer dashboard' };

export default async function UserDashboardPage() {
  const session = await requireRole('user');
  const overview = await serverApiGet<BuyerOverview>('/dashboard/buyer');

  const stats = [
    { label: 'Total orders', value: String(overview.totalOrders), icon: ShoppingBag },
    { label: 'Total spent', value: formatMoney(overview.totalSpent), icon: Wallet },
    { label: 'Wishlist', value: String(overview.wishlistCount), icon: Heart },
  ];

  return (
    <div>
      <PageHeader
        title={`Welcome, ${session.user.name.split(' ')[0]}`}
        description="Track your orders, saved items and reviews in one place."
        action={
          <Link href="/listings" className={buttonVariants({ size: 'md' })}>
            Browse listings
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 pt-5 sm:pt-6">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                <stat.icon className="size-5" />
              </span>
              <div>
                <p className="text-sm text-muted">{stat.label}</p>
                <p className="text-2xl font-semibold tracking-tight text-ink">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Recent orders</h2>
          <Link href="/dashboard/user/orders" className="text-sm text-muted hover:text-ink">
            View all
          </Link>
        </div>
        {overview.recentOrders.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="No orders yet"
            description="When you buy something, it will show up here."
          />
        ) : (
          <OrdersTable
            orders={overview.recentOrders}
            viewer="buyer"
            detailBase="/dashboard/user/orders"
          />
        )}
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Recent reviews</h2>
          <Link href="/dashboard/user/reviews" className="text-sm text-muted hover:text-ink">
            View all
          </Link>
        </div>
        {overview.recentReviews.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-6 text-sm text-muted">
            You have not written any reviews yet.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {overview.recentReviews.map((review) => (
              <ReviewCard
                key={review.id}
                rating={review.rating}
                comment={review.comment}
                subject={review.listing.title}
                date={review.createdAt}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
