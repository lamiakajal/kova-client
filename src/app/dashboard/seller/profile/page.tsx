import type { Metadata } from 'next';
import { PageHeader } from '@/components/dashboard/page-header';
import { ProfileForm } from '@/components/profile/profile-form';
import { Card, CardContent } from '@/components/ui/card';
import { requireRole } from '@/lib/session';

export const metadata: Metadata = { title: 'Profile settings' };

export default async function ProfilePage() {
  const { user } = await requireRole('seller');

  return (
    <div>
      <PageHeader
        title="Profile settings"
        description="Update your personal details and contact information."
      />
      <Card className="max-w-3xl">
        <CardContent className="pt-5 sm:pt-6">
          <ProfileForm user={user} showBusiness />
        </CardContent>
      </Card>
    </div>
  );
}
