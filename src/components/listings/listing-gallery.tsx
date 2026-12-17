'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ListingImage } from './listing-image';

export function ListingGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const sources = images.length > 0 ? images : [undefined];

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-subtle">
        <ListingImage
          src={sources[active]}
          alt={title}
          sizes="(min-width: 1024px) 55vw, 100vw"
          priority
        />
      </div>

      {sources.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-3">
          {sources.map((source, index) => (
            <li key={`${source}-${index}`}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1}`}
                aria-current={index === active}
                className={cn(
                  'relative block aspect-square w-full overflow-hidden rounded-xl border bg-subtle transition-opacity',
                  index === active ? 'border-ink' : 'border-line opacity-70 hover:opacity-100',
                )}
              >
                <ListingImage src={source} alt="" sizes="120px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
