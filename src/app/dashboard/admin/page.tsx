import { ClipboardList, Receipt, ShoppingBag, Store, UserCheck, Users, Wallet } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChartCard } from '@/components/charts/chart-card';
import { DonutChart } from '@/components/charts/donut-chart';
import { HorizontalBars } from '@/components/charts/horizontal-bars';
import { TrendChart } from '@/components/charts/trend-chart';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { buttonVariants } from '@/components/ui/button';
import { serverApiGet } from '@/lib/api-server';
import { formatMoney } from '@/lib/format';
import { requireRole } from '@/lib/session';
import type { AdminOverview } from '@/lib/types';

export const metadata: Metadata = { title: 'Admin dashboard' };

export default async function AdminDashboardPage() {
  const session = await requireRole('admin');
  const overview = await serverApiGet<AdminOverview>('/dashboard/admin');
  const { listings, sellers, applications } = overview;

  return (
    <div>
      <PageHeader
        title={`Welcome, ${session.user.name.split(' ')[0]}`}
        description="Platform health, growth and what needs your attention."
        action={
          applications.pending > 0 ? (
            <Link href="/dashboard/admin/sellers" className={buttonVariants({ size: 'md' })}>
              <UserCheck />
              {applications.pending} application{applications.pending === 1 ? '' : 's'} to review
            </Link>
          ) : undefined
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total users" value={String(overview.totalUsers)} icon={Users} />
        <StatCard
          label="Sellers"
          value={String(sellers.pending + sellers.approved)}
          icon={Store}
          hint={`${sellers.approved} approved, ${sellers.pending} pending`}
        />
        <StatCard
          label="Listings"
          value={String(listings.total)}
          icon={ClipboardList}
          hint={`${listings.active} active, ${listings.pending} pending, ${listings.sold} sold`}
        />
        <StatCard label="Orders" value={String(overview.totalOrders)} icon={ShoppingBag} />
        <StatCard label="Revenue" value={formatMoney(overview.revenue)} icon={Wallet} />
        <StatCard
          label="Applications"
          value={String(applications.pending)}
          icon={Receipt}
          hint="Waiting for review"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <ChartCard
          title="Revenue"
          description="Paid orders over the last 12 months"
          className="xl:col-span-2"
        >
          <TrendChart
            data={overview.monthly}
            series={[{ key: 'revenue', label: 'Revenue', color: 'var(--chart-2)', currency: true }]}
          />
        </ChartCard>
        <ChartCard title="Listing status" description="All listings on the platform">
          <DonutChart
            data={[
              { name: 'Active', value: listings.active, color: 'var(--chart-2)' },
              { name: 'Pending', value: listings.pending, color: 'var(--chart-4)' },
              { name: 'Sold', value: listings.sold, color: 'var(--chart-1)' },
              { name: 'Rejected', value: listings.rejected, color: 'var(--chart-5)' },
            ]}
          />
        </ChartCard>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ChartCard title="Orders and new listings" description="Monthly activity">
          <TrendChart
            variant="bar"
            data={overview.monthly}
            series={[
              { key: 'orders', label: 'Orders', color: 'var(--chart-1)' },
              { key: 'listings', label: 'New listings', color: 'var(--chart-2)' },
            ]}
          />
        </ChartCard>
        <ChartCard title="Popular categories" description="By number of listings">
          <HorizontalBars data={overview.popularCategories} />
        </ChartCard>
      </div>

      <div className="mt-6">
        <ChartCard
          title="Seller application decisions"
          description="Approvals and rejections per month"
        >
          <TrendChart
            variant="bar"
            height={220}
            data={applications.monthly}
            series={[
              { key: 'approved', label: 'Approved', color: 'var(--chart-2)' },
              { key: 'rejected', label: 'Rejected', color: 'var(--chart-4)' },
            ]}
          />
        </ChartCard>
      </div>
    </div>
  );
}
