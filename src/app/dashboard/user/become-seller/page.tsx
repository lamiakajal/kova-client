import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PageHeader } from '@/components/dashboard/page-header';
import { BecomeSellerForm } from '@/components/seller/become-seller-form';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { serverApiGet } from '@/lib/api-server';
import { formatDate } from '@/lib/format';
import { requireRole } from '@/lib/session';
import type { SellerApplication } from '@/lib/types';

export const metadata: Metadata = { title: 'Become a seller' };

export default async function BecomeSellerPage() {
  const session = await requireRole('user', 'seller');

  if (session.user.role === 'seller' && session.user.sellerStatus === 'approved') {
    redirect('/dashboard/seller');
  }

  const { application } = await serverApiGet<{ application: SellerApplication | null }>(
    '/seller-applications/me',
  );

  const pending = application?.status === 'pending';
  const rejected = application?.status === 'rejected' || session.user.sellerStatus === 'rejected';

  return (
    <div>
      <PageHeader
        title="Become a seller"
        description="Apply once, get verified by our team, then list your pre-owned goods for buyers worldwide."
      />

      {application && (
        <Card className="mb-8 max-w-2xl">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>{application.businessName || 'Your application'}</CardTitle>
              {application.status === 'pending' && (
                <Badge tone="pending">
                  <Clock className="size-3.5" />
                  Under review
                </Badge>
              )}
              {application.status === 'approved' && (
                <Badge tone="success">
                  <CheckCircle2 className="size-3.5" />
                  Approved
                </Badge>
              )}
              {application.status === 'rejected' && (
                <Badge tone="danger">
                  <XCircle className="size-3.5" />
                  Not approved
                </Badge>
              )}
            </div>
            <CardDescription>Submitted {formatDate(application.createdAt)}</CardDescription>
          </CardHeader>
          <CardContent>
            {pending && (
              <p className="text-sm text-muted">
                Your application is being reviewed. We will notify you as soon as there is a
                decision.
              </p>
            )}
            {application.status === 'rejected' && (
              <p className="text-sm text-muted">
                {application.note ?? 'Your application did not meet our requirements.'} You can
                update your details and apply again below.
              </p>
            )}
            {application.status === 'approved' && (
              <Link href="/dashboard/seller" className={buttonVariants({ size: 'md' })}>
                Go to seller dashboard
              </Link>
            )}
          </CardContent>
        </Card>
      )}

      {!pending && application?.status !== 'approved' && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>{rejected ? 'Apply again' : 'Seller application'}</CardTitle>
            <CardDescription>
              Tell us about your shop and upload a document so we can verify who you are.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BecomeSellerForm />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
