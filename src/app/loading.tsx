import { RouteLoading } from '@/components/feedback/route-loading';
import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <RouteLoading>
      <Skeleton className="h-12 w-2/3 max-w-md" />
      <Skeleton className="mt-4 h-5 w-full max-w-xl" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-48 rounded-2xl" />
      </div>
    </RouteLoading>
  );
}
