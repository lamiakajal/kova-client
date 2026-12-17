import { Reveal } from '@/components/ui/reveal';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { Listing } from '@/lib/types';
import { ListingCard } from './listing-card';

const gridClass = 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4';

export function ListingGrid({
  listings,
  className,
  columns,
}: {
  listings: Listing[];
  className?: string;
  /** Override the default responsive columns, e.g. when a sidebar takes space. */
  columns?: string;
}) {
  return (
    <div className={cn(columns ?? gridClass, className)}>
      {listings.map((listing, index) => (
        <Reveal key={listing.id} delay={(index % 4) * 0.05} className="h-full">
          <ListingCard listing={listing} priority={index < 3} />
        </Reveal>
      ))}
    </div>
  );
}

export function ListingGridSkeleton({ count = 8, columns }: { count?: number; columns?: string }) {
  return (
    <div className={columns ?? gridClass} aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-2xl border border-line bg-surface">
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="h-11 w-full rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
