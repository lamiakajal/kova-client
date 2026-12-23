import { searchListings } from '@/lib/data';
import { ListingGrid } from './listing-grid';

/** A few popular listings from the same category, leaving out the one being viewed. */
export async function SimilarListings({
  categorySlug,
  excludeId,
}: {
  categorySlug: string;
  excludeId: string;
}) {
  const data = await searchListings({
    category: categorySlug,
    condition: [],
    sort: 'popular',
    page: 1,
  }).catch(() => null);

  const items = (data?.items ?? []).filter((item) => item.id !== excludeId).slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section className="mt-16 border-t border-line pt-10">
      <h2 className="font-serif text-3xl tracking-tight text-ink">Similar listings</h2>
      <ListingGrid
        listings={items}
        className="mt-6"
        columns="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      />
    </section>
  );
}
