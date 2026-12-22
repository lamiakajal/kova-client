import { CategoryCard } from '@/components/categories/category-card';
import { Reveal } from '@/components/ui/reveal';
import { getCategories } from '@/lib/data';

export async function PopularCategories() {
  const categories = await getCategories({ patient: true }).catch(() => []);
  const popular = [...categories].sort((a, b) => b.listingCount - a.listingCount).slice(0, 8);

  if (popular.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
      {popular.map((category, index) => (
        <Reveal key={category.id} delay={(index % 4) * 0.06}>
          <CategoryCard category={category} />
        </Reveal>
      ))}
    </div>
  );
}
