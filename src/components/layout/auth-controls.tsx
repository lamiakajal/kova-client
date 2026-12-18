'use client';

import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useSession } from '@/lib/auth-client';
import { NotificationBell } from '@/components/notifications/notification-bell';
import { UserMenu } from './user-menu';

/** Desktop area of the navbar: sign-in actions for guests, account menu for members. */
export function AuthControls() {
  const { data: session, isPending } = useSession();

  if (isPending) return <Skeleton className="ml-1 size-9 rounded-full" />;

  if (session) {
    return (
      <div className="ml-1 flex items-center gap-1">
        <NotificationBell />
        <UserMenu user={session.user} />
      </div>
    );
  }

  return (
    <div className="ml-1 hidden items-center gap-2 sm:flex">
      <Link href="/login" className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
        Login
      </Link>
      <Link href="/register" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
        Register
      </Link>
    </div>
  );
}
