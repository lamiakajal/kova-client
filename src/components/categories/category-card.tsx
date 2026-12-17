import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { ListingImage } from '@/components/listings/listing-image';
import type { Category } from '@/lib/types';

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-subtle"
    >
      <ListingImage
        src={category.image}
        alt={category.name}
        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw"
        className="transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 pt-16 sm:p-5 sm:pt-20">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-white sm:text-lg">{category.name}</h3>
            <p className="mt-0.5 text-xs text-white/75">
              {category.listingCount} {category.listingCount === 1 ? 'listing' : 'listings'}
            </p>
          </div>
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-black transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
