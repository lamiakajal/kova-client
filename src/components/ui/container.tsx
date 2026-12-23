import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  // A narrower max-w-* from the caller replaces the default widths. Without this, the wide-screen
  // default would still win and stretch narrow pages such as sign-in on large monitors.
  const customWidth = /(^|\s)max-w-/.test(className ?? '');
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-10',
        !customWidth && 'max-w-[1360px] 3xl:max-w-[1600px]',
        className,
      )}
      {...props}
    />
  );
}
