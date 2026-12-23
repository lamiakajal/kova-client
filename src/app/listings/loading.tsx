import { ListingGridSkeleton } from '@/components/feedback/listing-grid-skeleton';
import { RouteLoading } from '@/components/feedback/route-loading';
import { Skeleton } from '@/components/ui/skeleton';

export default function ListingsLoading() {
  return (
    <RouteLoading label="Loading listings">
      <Skeleton className="h-12 w-1/2 max-w-sm" />
      <Skeleton className="mt-4 h-5 w-full max-w-lg" />
      <div className="mt-10 grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <Skeleton className="hidden h-96 rounded-2xl lg:block" />
        <ListingGridSkeleton count={6} />
      </div>
    </RouteLoading>
  );
}
