import { formatDate } from '@/lib/format';
import { StarRating } from './star-rating';

interface ReviewCardProps {
  rating: number;
  comment: string;
  author?: string;
  subject?: string;
  date: string;
}

export function ReviewCard({ rating, comment, author, subject, date }: ReviewCardProps) {
  return (
    <figure className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <StarRating rating={rating} />
        <time className="text-xs text-muted" dateTime={date}>
          {formatDate(date)}
        </time>
      </div>
      {comment ? (
        <blockquote className="mt-3 text-sm leading-relaxed text-ink">{comment}</blockquote>
      ) : (
        <p className="mt-3 text-sm text-muted">No written review.</p>
      )}
      {(author || subject) && (
        <figcaption className="mt-4 text-xs text-muted">
          {author && <span className="font-medium text-ink">{author}</span>}
          {author && subject && <span> on </span>}
          {subject && <span>{subject}</span>}
        </figcaption>
      )}
    </figure>
  );
}
