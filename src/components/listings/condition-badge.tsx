import { Badge } from '@/components/ui/badge';
import { conditionLabels } from '@/lib/format';
import type { ListingCondition } from '@/lib/types';

export function ConditionBadge({
  condition,
  className,
}: {
  condition: ListingCondition;
  className?: string;
}) {
  return (
    <Badge tone="neutral" className={className}>
      {conditionLabels[condition]}
    </Badge>
  );
}
