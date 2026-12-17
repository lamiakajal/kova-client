'use client';

import { ImageOff } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ListingImageProps {
  src: string | undefined;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Fills its parent. Shows a neutral placeholder when the image is missing or fails to load. */
export function ListingImage({ src, alt, sizes, priority, className }: ListingImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div className="flex size-full items-center justify-center bg-subtle text-muted">
        <ImageOff className="size-6" aria-hidden="true" />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailedSrc(src)}
      className={cn('object-cover', className)}
    />
  );
}
