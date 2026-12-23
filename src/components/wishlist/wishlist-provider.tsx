'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { apiFetch } from '@/lib/api-client';
import { useSession } from '@/lib/auth-client';
import { notify } from '@/lib/notify';

interface WishlistContextValue {
  /** False for guests and administrators, who cannot save listings. */
  enabled: boolean;
  /** How many listings are saved right now. */
  count: number;
  isSaved: (listingId: string) => boolean;
  toggle: (listingId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue>({
  enabled: false,
  count: 0,
  isSaved: () => false,
  toggle: async () => undefined,
});

export const useWishlist = () => useContext(WishlistContext);

/** Loads the saved listing ids once per session so every heart button can render instantly. */
export function WishlistProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const role = session?.user.role;
  const userId = session?.user.id;

  useEffect(() => {
    if (!userId || role === 'admin') return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      apiFetch<{ ids: string[] }>('/wishlist/ids')
        .then((data) => {
          if (!cancelled) setSaved(new Set(data.ids));
        })
        .catch(() => undefined);
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [userId, role]);

  const toggle = useCallback(
    async (listingId: string) => {
      if (!session) {
        router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
        return;
      }

      const wasSaved = saved.has(listingId);
      setSaved((current) => {
        const next = new Set(current);
        if (wasSaved) next.delete(listingId);
        else next.add(listingId);
        return next;
      });

      try {
        await apiFetch(`/wishlist/${listingId}`, { method: wasSaved ? 'DELETE' : 'PUT' });
        notify.success(wasSaved ? 'Removed from wishlist' : 'Saved to wishlist');
        router.refresh();
      } catch (error) {
        setSaved((current) => {
          const next = new Set(current);
          if (wasSaved) next.add(listingId);
          else next.delete(listingId);
          return next;
        });
        notify.error('Could not update your wishlist', {
          description: error instanceof Error ? error.message : undefined,
        });
      }
    },
    [pathname, router, saved, session],
  );

  const value = useMemo<WishlistContextValue>(
    () => ({
      enabled: role !== 'admin',
      count: saved.size,
      isSaved: (id) => saved.has(id),
      toggle,
    }),
    [role, saved, toggle],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
