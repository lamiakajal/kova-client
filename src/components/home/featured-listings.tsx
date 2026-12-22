import { PackageOpen } from 'lucide-react';
import Link from 'next/link';
import { MoreListings } from './more-listings';
import { WakingUp } from '@/components/feedback/waking-up';
import { ListingGrid } from '@/components/listings/listing-grid';
import { buttonVariants } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { getFeaturedListings } from '@/lib/data';

export async function FeaturedListings() {
  const listings = await getFeaturedListings(8, { patient: true }).catch(() => null);

  if (!listings) {
    return (
      <WakingUp
        title="Waking up the marketplace"
        description="Our server is starting after a quiet spell. This can take up to a minute, and the page will refresh on its own."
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
