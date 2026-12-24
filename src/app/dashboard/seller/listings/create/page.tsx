import type { Metadata } from 'next';
import { PageHeader } from '@/components/dashboard/page-header';
import { ListingForm } from '@/components/seller/listing-form';
import { Card, CardContent } from '@/components/ui/card';
import { getCategories } from '@/lib/data';
import { requireApprovedSeller } from '@/lib/session';

export const metadata: Metadata = { title: 'Create listing' };

export default async function CreateListingPage() {
  await requireApprovedSeller();
  const categories = await getCategories();

  return (
    <div>
      <PageHeader
        title="Create listing"
        description="Add clear photos and an honest description. New listings are reviewed before they go live."
      />
      <Card className="max-w-3xl">
        <CardContent className="pt-5 sm:pt-6">
          <ListingForm categories={categories} />
        </CardContent>
      </Card>
    </div>
  );
}
