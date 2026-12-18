'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  /** Seconds to offset the float so cards drift out of sync. */
  delay?: number;
}

/** A card that drifts gently up and down, used for hero callouts. */
export function FloatingCard({ children, className, delay = 0 }: FloatingCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(
        'flex items-center gap-3 rounded-2xl border border-line bg-surface/95 p-3.5 pr-5 shadow-[0_8px_30px_rgb(0_0_0/0.08)] backdrop-blur dark:shadow-[0_8px_30px_rgb(0_0_0/0.5)]',
        className,
      )}
      animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
