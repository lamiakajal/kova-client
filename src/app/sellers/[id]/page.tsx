import { CalendarDays, PackageOpen, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Avatar } from '@/components/layout/user-menu';
import { ListingGrid } from '@/components/listings/listing-grid';
import { ReviewCard } from '@/components/reviews/review-card';
import { StarRating } from '@/components/reviews/star-rating';
import { Badge } from '@/components/ui/badge';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { ApiError } from '@/lib/api-error';
import { getSellerListings, getSellerProfile, getSellerReviews } from '@/lib/data';
import { formatMonthYear } from '@/lib/format';
import type { SellerProfile } from '@/lib/types';

type Params = Promise<{ id: string }>;

async function loadSeller(id: string): Promise<SellerProfile> {
  try {
    return await getSellerProfile(id);
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    throw error;
  }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  try {
    const seller = await getSellerProfile(id);
    const name = seller.businessName ?? seller.name;
    return {
      title: `${name} on Kova`,
      description:
        seller.businessDescription?.slice(0, 160) ?? `Listings and reviews from ${name}.`,
    };
  } catch {
    return { title: 'Seller' };
  }
}

export default async function SellerProfilePage({ params }: { params: Params }) {
  const { id } = await params;
  const seller = await loadSeller(id);
  const [listings, reviews] = await Promise.all([
    getSellerListings(id).catch(() => []),
    getSellerReviews(id, 6).catch(() => null),
  ]);
  const name = seller.businessName ?? seller.name;

  return (
    <Container className="py-10 sm:py-14">
      <section className="flex flex-col gap-6 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <Avatar
          user={{ name, email: '', image: seller.image }}
          className="size-24 text-2xl sm:size-28"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-4xl tracking-tight text-ink">{name}</h1>
            {seller.verified && (
              <Badge tone="verified">
                <ShieldCheck className="size-3.5" />
                Verified seller
              </Badge>
            )}
          </div>
          {seller.businessDescription && (
            <p className="mt-3 max-w-2xl text-muted">{seller.businessDescription}</p>
          )}
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
            <div className="flex items-center gap-2">
              <CalendarDays className="size-4" aria-hidden="true" />
              <dd>Member since {formatMonthYear(seller.memberSince)}</dd>
            </div>
            <div className="flex items-center gap-2">
              <PackageOpen className="size-4" aria-hidden="true" />
              <dd>
                {seller.listingCount} {seller.listingCount === 1 ? 'listing' : 'listings'}
              </dd>
            </div>
            {seller.rating.average ? (
              <div className="flex items-center gap-2">
                <StarRating rating={seller.rating.average} size="sm" />
                <dd>
                  {seller.rating.average} ({seller.rating.count})
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-3xl tracking-tight text-ink">Listings</h2>
        <div className="mt-6">
          {listings.length === 0 ? (
            <EmptyState
              icon={PackageOpen}
              title="No live listings right now"
              description="This seller has nothing available at the moment. Check back soon."
            />
          ) : (
            <ListingGrid listings={listings} />
          )}
        </div>
      </section>

      {reviews && reviews.items.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="font-serif text-3xl tracking-tight text-ink">Buyer reviews</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {reviews.items.map((review) => (
              <ReviewCard
                key={review.id}
                rating={review.rating}
                comment={review.comment}
                author={review.reviewer}
                subject={review.listingTitle}
                date={review.createdAt}
              />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
