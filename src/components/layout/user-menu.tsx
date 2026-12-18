'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Heart, LayoutDashboard, LogOut, Package, Settings, Store } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { clearAccessToken } from '@/lib/api-client';
import { authClient } from '@/lib/auth-client';
import { notify } from '@/lib/notify';
import { accountMenuLinks } from '@/lib/roles';
import { cn } from '@/lib/utils';

export interface MenuUser {
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
  sellerStatus?: string | null;
}

function initialsOf(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function Avatar({ user, className }: { user: MenuUser; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex size-9 items-center justify-center overflow-hidden rounded-full border border-line bg-subtle text-xs font-semibold text-ink',
        className,
      )}
    >
      {user.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={user.image} alt="" className="size-full object-cover" />
      ) : (
        initialsOf(user.name) || 'K'
      )}
    </span>
  );
}

const linkIcons = {
  Dashboard: LayoutDashboard,
  'My Listings': Store,
  'My Orders': Package,
  Wishlist: Heart,
  'Profile Settings': Settings,
} as const;

function roleBadge(user: MenuUser) {
  if (user.role === 'admin') return <Badge tone="verified">Admin</Badge>;
  if (user.role === 'seller') {
    return user.sellerStatus === 'approved' ? (
      <Badge tone="verified">Verified seller</Badge>
    ) : (
      <Badge tone="pending">Seller pending</Badge>
    );
  }
  return <Badge>Buyer</Badge>;
}

export function useSignOut() {
  const router = useRouter();

  return async function signOut() {
    await authClient.signOut();
    clearAccessToken();
    notify.success('Signed out', { description: 'See you again soon.' });
    router.replace('/');
    router.refresh();
  };
}

export function UserMenu({ user }: { user: MenuUser }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const signOut = useSignOut();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="rounded-full transition-opacity hover:opacity-80"
      >
        <Avatar user={user} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="absolute top-full right-0 mt-3 w-72 origin-top-right rounded-2xl border border-line bg-surface p-2 shadow-[0_12px_40px_rgb(0_0_0/0.12)] dark:shadow-[0_12px_40px_rgb(0_0_0/0.5)]"
          >
            <div className="flex items-center gap-3 p-3">
              <Avatar user={user} className="size-11" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                <p className="truncate text-xs text-muted">{user.email}</p>
              </div>
            </div>
            <div className="px-3 pb-3">{roleBadge(user)}</div>

            <div className="border-t border-line pt-2">
              {accountMenuLinks(user.role).map((link) => {
                const Icon = linkIcons[link.label as keyof typeof linkIcons] ?? LayoutDashboard;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="flex h-10 items-center gap-3 rounded-xl px-3 text-sm text-ink transition-colors hover:bg-subtle"
                  >
                    <Icon className="size-4 text-muted" />
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-2 border-t border-line pt-2">
              <button
                type="button"
                role="menuitem"
                onClick={signOut}
                className="flex h-10 w-full items-center gap-3 rounded-xl px-3 text-sm text-danger transition-colors hover:bg-danger-soft"
              >
                <LogOut className="size-4" />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
