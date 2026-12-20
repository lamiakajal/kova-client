import { MessageSquareText } from 'lucide-react';
import type { Metadata } from 'next';
import { ReviewsTable } from '@/components/admin/reviews-table';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { AdminReview } from '@/lib/types';

export const metadata: Metadata = { title: 'Manage reviews' };

export default async function AdminReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireRole('admin');
  const { status, page } = await searchParams;
  const rating = ['1', '2', '3', '4', '5'].includes(status ?? '') ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (rating) query.set('rating', rating);
  const data = await serverApiGet<{
    items: AdminReview[];
    pagination: { page: number; totalPages: number };
  }>(`/admin/reviews?${query}`);

  return (
    <div>
      <PageHeader
        title="Reviews"
        description="Every review on the platform. Remove abusive or fraudulent ones."
      />

      <StatusTabs
        basePath="/dashboard/admin/reviews"
        current={rating}
        tabs={[
          { value: '', label: 'All' },
          { value: '5', label: '5 stars' },
          { value: '4', label: '4 stars' },
          { value: '3', label: '3 stars' },
          { value: '2', label: '2 stars' },
          { value: '1', label: '1 star' },
        ]}
      />

      {data.items.length === 0 ? (
        <EmptyState
          icon={MessageSquareText}
          title="No reviews found"
          description="Reviews will appear here."
        />
      ) : (
        <>
          <ReviewsTable reviews={data.items} />
          <ListPagination
            basePath="/dashboard/admin/reviews"
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            query={{ status: rating }}
          />
        </>
      )}
    </div>
  );
}
