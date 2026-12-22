import { PackageOpen, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { MoreListings } from './more-listings';
import { ListingGrid } from '@/components/listings/listing-grid';
import { buttonVariants } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { getFeaturedListings } from '@/lib/data';

export async function FeaturedListings() {
  const listings = await getFeaturedListings(8).catch(() => null);

  if (!listings) {
    return (
      <EmptyState
        icon={RefreshCw}
        title="Featured listings are unavailable"
        description="We could not reach the marketplace just now. Please refresh in a moment."
      />
    );
  }

  if (listings.length === 0) {
    return (
      <EmptyState
        icon={PackageOpen}
        title="No featured listings yet"
        description="Hand-picked listings will appear here soon."
        action={
          <Link href="/listings" className={buttonVariants({ variant: 'secondary' })}>
            Browse all listings
          </Link>
        }
      />
    );
  }

  return (
    <>
      <ListingGrid listings={listings} />
      <MoreListings excludeIds={listings.map((listing) => listing.id)} />
    </>
  );
}
