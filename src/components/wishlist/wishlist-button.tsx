'use client';

import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useWishlist } from './wishlist-provider';

interface WishlistButtonProps {
  listingId: string;
  className?: string;
  /** `overlay` floats on a card image; `labelled` is the full button used on the details page. */
  variant?: 'overlay' | 'labelled';
}

export function WishlistButton({ listingId, className, variant = 'overlay' }: WishlistButtonProps) {
  const { enabled, isSaved, toggle } = useWishlist();
  if (!enabled) return null;

  const saved = isSaved(listingId);
  const label = saved ? 'Remove from wishlist' : 'Save to wishlist';

  if (variant === 'labelled') {
    return (
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => void toggle(listingId)}
        className={cn(
          'inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-base font-medium text-ink transition-colors hover:bg-subtle',
          className,
        )}
      >
        <Heart className={cn('size-5', saved && 'fill-accent text-accent')} />
        {saved ? 'Saved' : 'Save'}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={saved}
      onClick={() => void toggle(listingId)}
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface/95 text-ink backdrop-blur transition-transform hover:scale-110',
        className,
      )}
    >
      <Heart className={cn('size-4', saved && 'fill-accent text-accent')} />
    </button>
  );
}
