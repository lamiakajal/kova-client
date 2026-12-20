import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { CategoryPills } from '@/components/categories/category-pills';
import { ListingGridSkeleton } from '@/components/listings/listing-grid';
import { ListingsBrowser } from '@/components/listings/listings-browser';
import { Container } from '@/components/ui/container';
import { ApiError } from '@/lib/api-error';
import { getCategories, getCategory } from '@/lib/data';
import { parseSearchParams } from '@/lib/listing-search';
import type { Category } from '@/lib/types';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function loadCategory(slug: string): Promise<Category> {
  try {
    return await getCategory(slug);
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    throw error;
  }
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { slug } = await params;
  try {
    const category = await getCategory(slug);
    return { title: category.name, description: category.description };
  } catch {
    return { title: 'Category' };
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const [category, allCategories] = await Promise.all([
    loadCategory(slug),
    getCategories().catch(() => []),
  ]);
  // The category comes from the path, so it is always applied and cannot be overridden.
  const filters = { ...parseSearchParams(await searchParams), category: category.slug };

  return (
    <Container className="py-10 sm:py-14">
      <CategoryPills categories={allCategories} activeSlug={category.slug} className="mb-8" />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href="/categories" className="hover:text-ink">
          Categories
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{category.name}</span>
      </nav>

      <header className="mb-10 max-w-2xl">
        <h1 className="font-serif text-5xl leading-tight tracking-tight text-ink sm:text-6xl">
          {category.name}
        </h1>
        <p className="mt-4 text-muted">{category.description}</p>
      </header>

      <Suspense
        key={JSON.stringify(filters)}
        fallback={
          <ListingGridSkeleton count={6} columns="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" />
        }
      >
        <ListingsBrowser
          basePath={`/categories/${category.slug}`}
          params={filters}
          hideCategoryFilter
        />
      </Suspense>
    </Container>
  );
}
