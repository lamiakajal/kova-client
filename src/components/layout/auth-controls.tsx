'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useSession } from '@/lib/auth-client';
import { NotificationBell } from '@/components/notifications/notification-bell';
import { useWishlist } from '@/components/wishlist/wishlist-provider';
import { UserMenu } from './user-menu';

/** Desktop area of the navbar: sign-in actions for guests, account menu for members. */
export function AuthControls() {
  const { data: session, isPending } = useSession();
  const { enabled: canSave, count } = useWishlist();

  if (isPending) return <Skeleton className="ml-1 size-9 rounded-full" />;

  if (session) {
    return (
      <div className="ml-1 flex items-center gap-1">
        {canSave && (
          <Link
            href="/wishlist"
            aria-label={count > 0 ? `Wishlist, ${count} saved` : 'Wishlist'}
            className={buttonVariants({
              variant: 'ghost',
              size: 'icon',
              className: 'relative hidden sm:inline-flex',
            })}
          >
            <Heart className="size-[18px]" />
            {count > 0 && (
              <span className="absolute top-1 right-1 flex min-w-4 items-center justify-center rounded-full bg-accent-solid px-1 text-[10px] leading-4 font-semibold text-accent-solid-fg">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </Link>
        )}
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
