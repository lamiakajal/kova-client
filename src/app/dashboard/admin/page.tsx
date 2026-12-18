import type { Metadata } from 'next';
import { AccountPanel } from '@/components/dashboard/account-panel';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { requireRole } from '@/lib/session';

export const metadata: Metadata = { title: 'Admin dashboard' };

export default async function AdminDashboardPage() {
  const session = await requireRole('admin');

  return (
    <AccountPanel
      eyebrow="Admin dashboard"
      title={`Welcome, ${session.user.name.split(' ')[0]}`}
      description="Oversee users, sellers, listings, orders and platform analytics."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone="verified">Administrator</Badge>
        <Link href="/dashboard/admin/sellers" className={buttonVariants({ size: 'md' })}>
          Review sellers
        </Link>
        <Link
          href="/dashboard/admin/listings"
          className={buttonVariants({ variant: 'secondary', size: 'md' })}
        >
          Moderate listings
        </Link>
      </div>
    </AccountPanel>
  );
}
