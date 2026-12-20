import { cn } from '@/lib/utils';

const strokes = ['M12 8.5V23.5', 'M21 8.5 12.2 16.2', 'M14.6 14.4 21.2 23.5'];

interface LogoMarkProps {
  className?: string;
  /** Kept for backwards compatibility. The mark always loops. */
  trigger?: 'mount' | 'view';
  loop?: boolean;
}

/**
 * Circular emblem with a sculpted K. A terracotta ribbon of light travels along the
 * letter and a thin ring orbits it. The motion is plain CSS, so it also works in the favicon.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      role="img"
      aria-label="Kova"
      className={cn('size-9 shrink-0 transition-transform duration-300 hover:scale-105', className)}
    >
      <circle cx="16" cy="16" r="16" className="fill-ink" />

      <circle
        className="logo-ring stroke-mark-ribbon"
        cx="16"
        cy="16"
        r="14.2"
        fill="none"
        strokeWidth="0.9"
        strokeLinecap="round"
        pathLength={1}
      />

      <g
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-canvas"
      >
        {strokes.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-mark-ribbon"
      >
        {strokes.map((d) => (
          <path key={d} d={d} className="logo-ribbon" pathLength={1} />
        ))}
      </g>
    </svg>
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
            'wordmark font-serif text-[1.7rem] leading-none font-semibold tracking-tight',
            wordmarkClassName,
          )}
        >
          Kova
        </span>
      )}
    </span>
  );
}
