import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10 3xl:max-w-[1600px]',
        className,
      )}
      {...props}
    />
  );
}
