import type { ReactNode } from 'react';
import { DashboardNav } from '@/components/dashboard/dashboard-nav';
import { Container } from '@/components/ui/container';
import { requireSession } from '@/lib/session';

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await requireSession();

  return (
    <Container className="grid gap-6 py-6 sm:py-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 lg:py-10 xl:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <DashboardNav
          role={session.user.role ?? 'user'}
          sellerStatus={session.user.sellerStatus}
        />
      </aside>
      <div className="min-w-0 pb-10">{children}</div>
    </Container>
  );
}
