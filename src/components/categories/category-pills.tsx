import {
  Armchair,
  BookOpen,
  Car,
  Frame,
  LayoutGrid,
  Refrigerator,
  Shirt,
  Smartphone,
  Tag,
  Tent,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { Category } from '@/lib/types';
import { cn } from '@/lib/utils';

const icons: Record<string, LucideIcon> = {
  electronics: Smartphone,
  furniture: Armchair,
  vehicles: Car,
  books: BookOpen,
  fashion: Shirt,
  'home-appliances': Refrigerator,
  'art-collectibles': Frame,
  'sports-outdoors': Tent,
};

interface CategoryPillsProps {
  categories: Category[];
  /** Slug of the category being viewed. Leave empty for the "All" pill. */
  activeSlug?: string;
  className?: string;
}

/** Quick category shortcuts: centred rows on large screens, a smooth swipe row on phones. */
export function CategoryPills({ categories, activeSlug, className }: CategoryPillsProps) {
  if (categories.length === 0) return null;

  const items = [
    { key: 'all', label: 'All', href: '/listings', icon: LayoutGrid, active: !activeSlug },
    ...categories.map((category) => ({
      key: category.slug,
      label: category.name,
      href: `/categories/${category.slug}`,
      icon: icons[category.slug] ?? Tag,
      active: category.slug === activeSlug,
    })),
  ];

  return (
    <nav aria-label="Shop by category" className={className}>
      <ul className="-mx-4 flex snap-x [scrollbar-width:none] gap-2 overflow-x-auto scroll-smooth px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <li key={item.key} className="shrink-0 snap-start">
            <Link
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors',
                item.active
                  ? 'border-accent-solid bg-accent-solid text-accent-solid-fg'
                  : 'border-line bg-surface text-ink hover:border-accent hover:bg-subtle',
              )}
            >
              <item.icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
