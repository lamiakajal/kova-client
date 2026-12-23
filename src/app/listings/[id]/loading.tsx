import { RouteLoading } from '@/components/feedback/route-loading';
import { Skeleton } from '@/components/ui/skeleton';

export default function ListingDetailsLoading() {
  return (
    <RouteLoading label="Loading listing">
      <Skeleton className="h-4 w-56" />
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <Skeleton className="aspect-[4/3] rounded-3xl" />
          <div className="mt-4 grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="aspect-square rounded-xl" />
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-10 w-4/5" />
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-24 w-full" />
          <div className="flex gap-3">
            <Skeleton className="h-12 w-40 rounded-full" />
            <Skeleton className="h-12 w-28 rounded-full" />
          </div>
          <Skeleton className="h-28 w-full rounded-2xl" />
        </div>
      </div>
    </RouteLoading>
  );
}
