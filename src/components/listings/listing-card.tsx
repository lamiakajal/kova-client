import { MapPin } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { formatPrice } from '@/lib/format';
import type { Listing } from '@/lib/types';
import { WishlistButton } from '@/components/wishlist/wishlist-button';
import { ConditionBadge } from './condition-badge';
import { ListingImage } from './listing-image';

export function ListingCard({
  listing,
  priority = false,
}: {
  listing: Listing;
  priority?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-muted/50">
      <div className="relative">
        <Link
          href={`/listings/${listing.id}`}
          className="relative block aspect-[4/3] overflow-hidden bg-subtle"
          tabIndex={-1}
          aria-hidden="true"
        >
          <ListingImage
            src={listing.images[0]}
            alt={listing.title}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 33vw, 100vw"
            priority={priority}
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <ConditionBadge
            condition={listing.condition}
            className="absolute top-3 left-3 border border-line bg-surface text-ink"
          />
        </Link>
        <WishlistButton listingId={listing.id} className="absolute top-3 right-3" />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">
          {listing.category?.name ?? 'Uncategorised'}
        </p>
        <h3 className="mt-1.5 line-clamp-1 text-base font-semibold tracking-tight text-ink">
          {listing.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 min-h-10 text-sm text-muted">{listing.description}</p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <p className="text-xl font-semibold tracking-tight text-ink">
            {formatPrice(listing.price)}
          </p>
          <p className="flex min-w-0 items-center gap-1 text-xs text-muted">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">{listing.location}</span>
          </p>
        </div>

        <Link
          href={`/listings/${listing.id}`}
          className={buttonVariants({ variant: 'secondary', size: 'md', className: 'mt-5 w-full' })}
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
