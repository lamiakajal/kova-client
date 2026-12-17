'use client';

import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { useSession } from '@/lib/auth-client';

/** Guests see Login and Register in the mobile menu; members already have the avatar menu. */
export function MobileAuthActions({ onNavigate }: { onNavigate: () => void }) {
  const { data: session, isPending } = useSession();

  if (session || isPending) return null;

  return (
    <div className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-4 sm:hidden">
      <Link
        href="/login"
        onClick={onNavigate}
        className={buttonVariants({ variant: 'secondary', size: 'md' })}
      >
        Login
      </Link>
      <Link
        href="/register"
        onClick={onNavigate}
        className={buttonVariants({ variant: 'primary', size: 'md' })}
      >
        Register
      </Link>
    </div>
  );
}
