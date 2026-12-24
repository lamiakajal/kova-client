import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/dashboard/page-header';
import { ListingForm } from '@/components/seller/listing-form';
import { Card, CardContent } from '@/components/ui/card';
import { ApiError } from '@/lib/api-error';
import { serverApiGet } from '@/lib/api-server';
import { getCategories } from '@/lib/data';
import { requireApprovedSeller } from '@/lib/session';
import type { Listing } from '@/lib/types';

export const metadata: Metadata = { title: 'Edit listing' };

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  await requireApprovedSeller();
  const { id } = await params;

  const [listing, categories] = await Promise.all([
    serverApiGet<Listing>(`/seller/listings/${encodeURIComponent(id)}`).catch((error) => {
      if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
      throw error;
    }),
    getCategories(),
  ]);

  return (
    <div>
      <PageHeader
        title="Edit listing"
        description="Saving your changes sends the listing back for review before it is shown again."
      />
      <Card className="max-w-3xl">
        <CardContent className="pt-5 sm:pt-6">
          <ListingForm
            categories={categories}
            listingId={listing.id}
            initial={{
              title: listing.title,
              description: listing.description,
              categoryId: listing.category?.id ?? '',
              condition: listing.condition,
              price: listing.price,
              location: listing.location,
              images: listing.images,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
