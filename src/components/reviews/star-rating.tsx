import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  className?: string;
  size?: 'sm' | 'md';
}

/** Read-only stars. The rating is rounded to the nearest whole star. */
export function StarRating({ rating, className, size = 'md' }: StarRatingProps) {
  const filled = Math.round(rating);

  return (
    <span
      className={cn('inline-flex items-center gap-0.5', className)}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={cn(
            size === 'sm' ? 'size-3.5' : 'size-4',
            index < filled ? 'fill-accent text-accent' : 'text-line',
          )}
        />
      ))}
    </span>
  );
}
