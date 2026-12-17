import type { Metadata } from 'next';
import { AccountPanel } from '@/components/dashboard/account-panel';
import { Badge } from '@/components/ui/badge';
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
      <Badge tone="verified">Administrator</Badge>
    </AccountPanel>
  );
}
