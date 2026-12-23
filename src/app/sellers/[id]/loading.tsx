import { ListingGridSkeleton } from '@/components/feedback/listing-grid-skeleton';
import { RouteLoading } from '@/components/feedback/route-loading';
import { Skeleton } from '@/components/ui/skeleton';

export default function SellerLoading() {
  return (
    <RouteLoading label="Loading seller">
      <div className="flex items-center gap-6 rounded-3xl border border-line bg-surface p-8">
        <Skeleton className="size-24 rounded-full" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-9 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </div>
      <div className="mt-12">
        <ListingGridSkeleton count={4} />
      </div>
    </RouteLoading>
  );
}
