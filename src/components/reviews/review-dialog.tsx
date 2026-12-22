'use client';

import { Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/dialog';
import { apiFetch } from '@/lib/api-client';
import { showSuccess } from '@/components/feedback/success-modal';
import { notify } from '@/lib/notify';
import { cn } from '@/lib/utils';

const labels = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

function StarPicker({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div className="mt-4">
      <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
        {Array.from({ length: 5 }, (_, index) => {
          const star = index + 1;
          return (
            <button
              key={star}
              type="button"
              aria-label={`${star} star${star > 1 ? 's' : ''}`}
              aria-pressed={value === star}
              onMouseEnter={() => setHover(star)}
              onClick={() => onChange(star)}
              className="rounded-full p-1 transition-transform hover:scale-110"
            >
              <Star
                className={cn('size-8', star <= shown ? 'fill-accent text-accent' : 'text-line')}
              />
            </button>
          );
        })}
      </div>
      <p className="mt-1 h-5 text-sm text-muted">{shown ? labels[shown - 1] : 'Select a rating'}</p>
    </div>
  );
}

export function ReviewDialog({ orderId, sellerName }: { orderId: string; sellerName: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);

  async function submit(comment?: string) {
    if (rating === 0) {
      notify.error('Choose a star rating first');
      return;
    }

    try {
      await apiFetch('/reviews', { method: 'POST', body: { orderId, rating, comment } });
      showSuccess({
        title: 'Thanks for your review',
        message: 'It helps other buyers shop with confidence.',
      });
      setOpen(false);
      router.refresh();
    } catch (error) {
      notify.error('Could not submit your review', {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Star />
        Leave a review
      </Button>
      <ConfirmDialog
        open={open}
        title="How was your experience?"
        description={
          <>
            Rate your order from {sellerName}.
            <StarPicker value={rating} onChange={setRating} />
          </>
        }
        confirmLabel="Submit review"
        withNote={{
          label: 'Your review (optional)',
          placeholder: 'What did you think of the item and the seller?',
        }}
        onConfirm={submit}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
