import type { Metadata } from 'next';
import Link from 'next/link';
import { AccountPanel } from '@/components/dashboard/account-panel';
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

  return (
    <AccountPanel
      eyebrow="Seller dashboard"
      title={`Welcome, ${session.user.name.split(' ')[0]}`}
      description="Manage your listings, sales and shop profile."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone="verified">Verified seller</Badge>
        <Link href="/dashboard/seller/listings/create" className={buttonVariants({ size: 'md' })}>
          Create listing
        </Link>
        <Link
          href="/dashboard/seller/listings"
          className={buttonVariants({ variant: 'secondary', size: 'md' })}
        >
          My listings
        </Link>
      </div>
    </AccountPanel>
  );
}
