'use client';

import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { StarRating } from '@/components/reviews/star-rating';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/dialog';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { apiFetch } from '@/lib/api-client';
import { formatDate } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { AdminReview } from '@/lib/types';

export function ReviewsTable({ reviews }: { reviews: AdminReview[] }) {
  const router = useRouter();
  const [target, setTarget] = useState<AdminReview | null>(null);

  async function remove() {
    if (!target) return;
    try {
      await apiFetch(`/admin/reviews/${target.id}`, { method: 'DELETE' });
      notify.success('Review removed');
      router.refresh();
    } catch (error) {
      notify.error('Could not remove the review', {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setTarget(null);
    }
  }

  return (
    <>
      <Table className="min-w-[52rem]">
        <THead>
          <Tr>
            <Th>Rating</Th>
            <Th>Review</Th>
            <Th>Reviewer</Th>
            <Th>Seller</Th>
            <Th>Date</Th>
            <Th className="text-right">Actions</Th>
          </Tr>
        </THead>
        <tbody>
          {reviews.map((review) => (
            <Tr key={review.id}>
              <Td>
                <StarRating rating={review.rating} size="sm" />
              </Td>
              <Td>
                <p className="max-w-72 truncate">
                  {review.comment || <span className="text-muted">No comment</span>}
                </p>
                <p className="max-w-72 truncate text-xs text-muted">{review.listingTitle}</p>
              </Td>
              <Td className="max-w-32 truncate">{review.reviewer.name}</Td>
              <Td className="max-w-32 truncate">{review.seller.name}</Td>
              <Td className="whitespace-nowrap text-muted">{formatDate(review.createdAt)}</Td>
              <Td>
                <div className="flex justify-end">
                  <Button size="sm" variant="danger" onClick={() => setTarget(review)}>
                    <Trash2 />
                    Remove
                  </Button>
                </div>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>

      <ConfirmDialog
        open={Boolean(target)}
        title="Remove this review?"
        description="Use this for abusive or fraudulent reviews. The order cannot be reviewed again unless the buyer is allowed to resubmit."
        confirmLabel="Remove review"
        tone="danger"
        onConfirm={remove}
        onClose={() => setTarget(null)}
      />
    </>
  );
}
