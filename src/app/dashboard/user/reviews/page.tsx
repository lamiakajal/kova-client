import { MessageSquareText } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { ListingImage } from '@/components/listings/listing-image';
import { ReviewCard } from '@/components/reviews/review-card';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { MyReview } from '@/lib/types';

export const metadata: Metadata = { title: 'My reviews' };

export default async function MyReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  await requireRole('user');
  const { page } = await searchParams;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const { items, pagination } = await serverApiGet<{
    items: MyReview[];
    pagination: { page: number; totalPages: number };
  }>(`/reviews/mine?page=${pageNumber}`);

  return (
    <div>
      <PageHeader
        title="My reviews"
        description="Reviews you have written for delivered orders. Each order can be reviewed once."
      />

      {items.length === 0 ? (
        <EmptyState
          icon={MessageSquareText}
          title="No reviews yet"
          description="After an order is delivered you can rate the seller from the order page."
        />
      ) : (
        <>
          <div className="grid gap-5 lg:grid-cols-2">
            {items.map((review) => (
              <div key={review.id} className="space-y-3">
                <Link
                  href={`/dashboard/user/orders/${review.orderId}`}
                  className="flex items-center gap-3 text-sm font-medium text-ink hover:underline"
                >
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-subtle">
                    <ListingImage src={review.listing.image ?? undefined} alt="" sizes="40px" />
                  </span>
                  <span className="truncate">{review.listing.title}</span>
                </Link>
                <ReviewCard
                  rating={review.rating}
                  comment={review.comment}
                  date={review.createdAt}
                />
              </div>
            ))}
          </div>
          <ListPagination
            basePath="/dashboard/user/reviews"
            page={pagination.page}
            totalPages={pagination.totalPages}
          />
        </>
      )}
    </div>
  );
}
