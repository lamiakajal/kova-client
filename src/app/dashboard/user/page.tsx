import type { Metadata } from 'next';
import Link from 'next/link';
import { AccountPanel } from '@/components/dashboard/account-panel';
import { buttonVariants } from '@/components/ui/button';
import { requireRole } from '@/lib/session';

export const metadata: Metadata = { title: 'Buyer dashboard' };

export default async function UserDashboardPage() {
  const session = await requireRole('user');

  return (
    <AccountPanel
      eyebrow="Buyer dashboard"
      title={`Welcome, ${session.user.name.split(' ')[0]}`}
      description="Track your orders, saved items and reviews in one place."
    >
      <div className="flex flex-wrap gap-3">
        <Link href="/listings" className={buttonVariants({ size: 'md' })}>
          Browse listings
        </Link>
        <Link
          href="/dashboard/user/become-seller"
          className={buttonVariants({ variant: 'secondary', size: 'md' })}
        >
          Become a seller
        </Link>
      </div>
    </AccountPanel>
  );
}
