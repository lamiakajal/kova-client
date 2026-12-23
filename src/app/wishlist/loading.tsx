import { ListingGridSkeleton } from '@/components/feedback/listing-grid-skeleton';
import { RouteLoading } from '@/components/feedback/route-loading';
import { Skeleton } from '@/components/ui/skeleton';

export default function WishlistLoading() {
  return (
    <RouteLoading label="Loading your wishlist">
      <Skeleton className="h-12 w-48" />
      <Skeleton className="mt-4 h-5 w-72" />
      <div className="mt-10">
        <ListingGridSkeleton count={4} />
      </div>
    </RouteLoading>
  );
}
