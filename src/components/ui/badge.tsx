import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-none',
  {
    variants: {
      tone: {
        neutral: 'bg-subtle text-muted',
        success: 'bg-success-soft text-success',
        pending: 'bg-pending-soft text-pending',
        danger: 'bg-danger-soft text-danger',
        verified: 'bg-verified-soft text-verified',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

/** Maps domain statuses (orders, listings, payments, sellers) to a badge tone. */
const statusTone: Record<string, VariantProps<typeof badgeVariants>['tone']> = {
  approved: 'success',
  active: 'success',
  paid: 'success',
  delivered: 'success',
  confirmed: 'success',
  pending: 'pending',
  shipped: 'pending',
  unpaid: 'pending',
  rejected: 'danger',
  cancelled: 'danger',
  failed: 'danger',
  refunded: 'danger',
  banned: 'danger',
  sold: 'neutral',
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <Badge
      tone={statusTone[status.toLowerCase()] ?? 'neutral'}
      className={cn('capitalize', className)}
    >
      {status}
    </Badge>
  );
}
