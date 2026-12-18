'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import { cn } from '@/lib/utils';

const strokes = ['M11 8.5v15', 'M20.5 9 11.5 16.2', 'M14.2 14.3 21 23.5'];

const CYCLE_SECONDS = 5.6;
// Draw in quickly, hold, then fade so the cycle can restart smoothly.
const CYCLE_TIMES = [0, 0.12, 0.86, 1];

const strokeVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (index: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.55, delay: 0.1 + index * 0.14, ease: [0.22, 1, 0.36, 1] },
  }),
};

const dotVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: 'spring', stiffness: 380, damping: 16, delay: 0.62 },
  },
};

interface LogoMarkProps {
  className?: string;
  /** Play the intro when the mark mounts, or when it scrolls into view. Used when `loop` is off. */
  trigger?: 'mount' | 'view';
  /** Replay the drawing animation continuously. */
  loop?: boolean;
}

export function LogoMark({ className, trigger = 'mount', loop = true }: LogoMarkProps) {
  const reduceMotion = useReducedMotion();
  const looping = loop && !reduceMotion;

  const triggerProps = reduceMotion
    ? { initial: 'visible', animate: 'visible' }
    : looping
      ? {}
      : trigger === 'view'
        ? { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.6 } }
        : { initial: 'hidden', animate: 'visible' };

  return (
    <motion.svg
      viewBox="0 0 32 32"
      role="img"
      aria-label="Kova"
      className={cn('size-9 shrink-0', className)}
      whileHover={reduceMotion ? undefined : { rotate: -6, scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      {...triggerProps}
    >
      <rect width="32" height="32" rx="9" className="fill-ink" />
      <g fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {strokes.map((d, index) =>
          looping ? (
            <motion.path
              key={d}
              d={d}
              className="stroke-canvas"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 1, 1], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: CYCLE_SECONDS,
                times: CYCLE_TIMES,
                delay: index * 0.14,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ) : (
            <motion.path
              key={d}
              d={d}
              custom={index}
              variants={strokeVariants}
              className="stroke-canvas"
            />
          ),
        )}
      </g>

      {looping && (
        <motion.circle
          cx="23.2"
          cy="8.6"
          r="2.1"
          className="fill-mark-dot"
          animate={{ scale: [1, 2.6], opacity: [0.5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 1 }}
          style={{ transformOrigin: '23.2px 8.6px' }}
        />
      )}

      {looping ? (
        <motion.circle
          cx="23.2"
          cy="8.6"
          r="2.1"
          className="fill-mark-dot"
          animate={{ scale: [0, 0, 1.3, 1, 1, 0] }}
          transition={{
            duration: CYCLE_SECONDS,
            times: [0, 0.1, 0.18, 0.24, 0.86, 1],
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '23.2px 8.6px' }}
        />
      ) : (
        <motion.circle
          cx="23.2"
          cy="8.6"
          r="2.1"
          variants={dotVariants}
          className="fill-mark-dot"
          style={{ transformOrigin: '23.2px 8.6px' }}
        />
      )}
    </motion.svg>
  );
}

interface LogoProps extends LogoMarkProps {
  showWordmark?: boolean;
  wordmarkClassName?: string;
}

export function Logo({
  showWordmark = true,
  wordmarkClassName,
  className,
  ...markProps
}: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark {...markProps} />
      {showWordmark && (
        <span
          className={cn(
            'font-serif text-[1.65rem] leading-none tracking-tight text-ink',
            wordmarkClassName,
          )}
        >
          Kova
        </span>
      )}
    </span>
  );
}
