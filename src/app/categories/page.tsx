import { Layers } from 'lucide-react';
import type { Metadata } from 'next';
import { CategoryCard } from '@/components/categories/category-card';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Reveal } from '@/components/ui/reveal';
import { getCategories } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Categories',
  description:
    'Explore pre-owned goods by category, from electronics and furniture to books and fashion.',
};

export default async function CategoriesPage() {
  const categories = await getCategories().catch(() => null);

  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-serif text-5xl leading-tight tracking-tight text-ink sm:text-6xl">
          Shop by category
        </h1>
        <p className="mt-4 text-muted">
          Find exactly what you need, organised the way you would look for it.
        </p>
      </header>

      {!categories || categories.length === 0 ? (
        <EmptyState
          icon={Layers}
          title={categories ? 'No categories yet' : 'Categories are unavailable'}
          description={
            categories
              ? 'Categories will appear here once they are added.'
              : 'Please try again in a moment.'
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={(index % 4) * 0.05}>
              <CategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      )}
    </Container>
  );
}
