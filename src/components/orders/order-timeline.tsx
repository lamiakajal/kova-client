import { Check } from 'lucide-react';
import { formatDateTime } from '@/lib/format';
import type { Order } from '@/lib/types';

export function OrderTimeline({ timeline }: { timeline: Order['timeline'] }) {
  return (
    <ol className="relative space-y-6 border-l border-line pl-6">
      {timeline.map((entry, index) => (
        <li key={`${entry.status}-${index}`} className="relative">
          <span className="absolute top-0.5 -left-[2.1rem] inline-flex size-5 items-center justify-center rounded-full bg-accent text-primary-fg">
            <Check className="size-3 text-white" />
          </span>
          <p className="text-sm font-medium text-ink">{entry.label}</p>
          <p className="text-xs text-muted">{formatDateTime(entry.at)}</p>
        </li>
      ))}
    </ol>
  );
}
