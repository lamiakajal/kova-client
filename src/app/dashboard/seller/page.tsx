import type { Metadata } from 'next';
import Link from 'next/link';
import { Store, Truck, ShoppingBag, Wallet } from 'lucide-react';
import { ChartCard } from '@/components/charts/chart-card';
import { DonutChart } from '@/components/charts/donut-chart';
import { TrendChart } from '@/components/charts/trend-chart';
import { AccountPanel } from '@/components/dashboard/account-panel';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { OrdersTable } from '@/components/orders/orders-table';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { formatMoney } from '@/lib/format';
import type { SellerOverview } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { requireRole } from '@/lib/session';

export const metadata: Metadata = { title: 'Seller dashboard' };

export default async function SellerDashboardPage() {
  const session = await requireRole('seller');
  const { sellerStatus, businessName } = session.user;

  if (sellerStatus !== 'approved') {
    const rejected = sellerStatus === 'rejected';

    return (
      <AccountPanel
        eyebrow="Seller dashboard"
        title={rejected ? 'Application not approved' : 'Application under review'}
        description={
          rejected
            ? 'Your seller application was not approved. You can keep buying on Kova and contact support if you have questions.'
            : 'Thanks for applying. An administrator is reviewing your application and you will be notified as soon as a decision is made.'
        }
      >
        <Card className="max-w-xl">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>{businessName || 'Your shop'}</CardTitle>
              <Badge tone={rejected ? 'danger' : 'pending'}>
                {rejected ? 'Rejected' : 'Pending'}
              </Badge>
            </div>
            <CardDescription>
              Listings, sales and analytics unlock once your account is approved.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/listings" className={buttonVariants({ variant: 'secondary', size: 'md' })}>
              Browse listings
            </Link>
          </CardContent>
        </Card>
      </AccountPanel>
    );
  }

  const overview = await serverApiGet<SellerOverview>('/dashboard/seller');

  return (
    <div>
      <PageHeader
        title={`Welcome, ${session.user.name.split(' ')[0]}`}
        description="Your shop at a glance: listings, sales and revenue."
        action={
          <Link href="/dashboard/seller/listings/create" className={buttonVariants({ size: 'md' })}>
            Create listing
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total listings"
          value={String(overview.listings.total)}
          icon={Store}
          hint={`${overview.listings.active} live, ${overview.listings.pending} pending, ${overview.listings.sold} sold`}
        />
        <StatCard label="Orders received" value={String(overview.totalOrders)} icon={ShoppingBag} />
        <StatCard label="Sales revenue" value={formatMoney(overview.revenue)} icon={Wallet} />
        <StatCard
          label="Pending shipments"
          value={String(overview.pendingShipments)}
          icon={Truck}
          hint={overview.pendingShipments > 0 ? 'Paid and waiting for you' : 'All caught up'}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <ChartCard
          title="Monthly revenue"
          description="Paid sales over the last 12 months"
          className="xl:col-span-2"
        >
          <TrendChart
            data={overview.monthly}
            series={[{ key: 'revenue', label: 'Revenue', color: 'var(--chart-2)', currency: true }]}
          />
        </ChartCard>
        <ChartCard title="Listing status" description="Where your listings stand">
          <DonutChart
            data={[
              { name: 'Live', value: overview.listings.active, color: 'var(--chart-2)' },
              { name: 'Pending', value: overview.listings.pending, color: 'var(--chart-4)' },
              { name: 'Sold', value: overview.listings.sold, color: 'var(--chart-1)' },
              { name: 'Rejected', value: overview.listings.rejected, color: 'var(--chart-5)' },
            ]}
          />
        </ChartCard>
      </div>

      <div className="mt-6">
        <ChartCard title="Monthly orders" description="Orders received per month">
          <TrendChart
            variant="bar"
            height={220}
            data={overview.monthly}
            series={[{ key: 'orders', label: 'Orders', color: 'var(--chart-1)' }]}
          />
        </ChartCard>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Recent orders</h2>
          <Link href="/dashboard/seller/sales" className="text-sm text-muted hover:text-ink">
            View all
          </Link>
        </div>
        {overview.recentOrders.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="No orders yet"
            description="Paid orders for your listings will appear here."
          />
        ) : (
          <OrdersTable
            orders={overview.recentOrders}
            viewer="seller"
            detailBase="/dashboard/seller/sales"
          />
        )}
      </section>
    </div>
  );
}
