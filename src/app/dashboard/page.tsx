import { redirect } from 'next/navigation';
import { dashboardPathFor } from '@/lib/roles';
import { requireSession } from '@/lib/session';

/** Sends each signed-in account to the dashboard that matches its role. */
export default async function DashboardIndexPage() {
  const session = await requireSession();
  redirect(dashboardPathFor(session.user.role));
}
