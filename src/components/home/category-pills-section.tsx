import { CategoryPills } from '@/components/categories/category-pills';
import { Container } from '@/components/ui/container';
import { getCategories } from '@/lib/data';

export async function CategoryPillsSection() {
  const categories = await getCategories({ patient: true }).catch(() => []);
  if (categories.length === 0) return null;

  return (
    <section className="border-b border-line py-6">
      <Container>
        <CategoryPills categories={categories} />
      </Container>
    </section>
  );
}
