import { CalendarDays, Eye, MapPin, ShieldCheck, Truck } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Avatar } from '@/components/layout/user-menu';
import { ConditionBadge } from '@/components/listings/condition-badge';
import { ListingGallery } from '@/components/listings/listing-gallery';
import { ShareButton } from '@/components/listings/share-button';
import { SimilarListings } from '@/components/listings/similar-listings';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { ReviewCard } from '@/components/reviews/review-card';
import { StarRating } from '@/components/reviews/star-rating';
import { WishlistButton } from '@/components/wishlist/wishlist-button';
import { getListing, getSellerReviews } from '@/lib/data';
import { ApiError } from '@/lib/api-error';
import { formatDate, formatMonthYear, formatPrice } from '@/lib/format';
import { getSession } from '@/lib/session';
import type { Listing } from '@/lib/types';

type Params = Promise<{ id: string }>;

async function loadListing(id: string): Promise<Listing> {
  try {
    return await getListing(id);
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    throw error;
  }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  try {
    const listing = await getListing(id);
    return {
      title: listing.title,
      description: listing.description.slice(0, 160),
      openGraph: { title: listing.title, description: listing.description.slice(0, 160) },
    };
  } catch {
    return { title: 'Listing' };
  }
}

export default async function ListingDetailsPage({ params }: { params: Params }) {
  const { id } = await params;
  const [listing, session] = await Promise.all([loadListing(id), getSession()]);
  const reviews = listing.seller
    ? await getSellerReviews(listing.seller.id).catch(() => null)
    : null;

  const isOwnListing = session?.user.id === listing.seller?.id;
  const isAdmin = session?.user.role === 'admin';
  const buyHref = session
    ? `/checkout/${listing.id}`
    : `/login?callbackUrl=${encodeURIComponent(`/listings/${listing.id}`)}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: listing.title,
    description: listing.description,
    image: listing.images,
    itemCondition:
      listing.condition === 'new'
        ? 'https://schema.org/NewCondition'
        : listing.condition === 'refurbished'
          ? 'https://schema.org/RefurbishedCondition'
          : 'https://schema.org/UsedCondition',
    offers: {
      '@type': 'Offer',
      price: listing.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <Container className="py-8 sm:py-12">
      <script
        type="application/ld+json"
        // "<" is escaped so listing text can never close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href="/listings" className="hover:text-ink">
          Listings
        </Link>
        {listing.category && (
          <>
            <span className="mx-2">/</span>
            <Link href={`/categories/${listing.category.slug}`} className="hover:text-ink">
              {listing.category.name}
            </Link>
          </>
        )}
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <ListingGallery images={listing.images} title={listing.title} />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <ConditionBadge condition={listing.condition} />
            {listing.category && <Badge>{listing.category.name}</Badge>}
          </div>

          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            {listing.title}
          </h1>
          <p className="mt-4 text-3xl font-semibold tracking-tight text-ink">
            {formatPrice(listing.price)}
          </p>

          <dl className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0" />
              <dd>{listing.location}</dd>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="size-4 shrink-0" />
              <dd>{formatDate(listing.createdAt)}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="size-4 shrink-0" />
              <dd>{listing.views} views</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            {isOwnListing || isAdmin ? (
              <p className="rounded-xl border border-line bg-subtle p-4 text-sm text-muted">
                {isOwnListing
                  ? 'This is your own listing, so it cannot be purchased from this account.'
                  : 'Administrators cannot purchase listings.'}
              </p>
            ) : (
              <Link
                href={buyHref}
                className={buttonVariants({ size: 'lg', className: 'w-full sm:w-auto sm:px-12' })}
              >
                Buy Now
              </Link>
            )}
            <WishlistButton listingId={listing.id} variant="labelled" />
            <ShareButton title={listing.title} />
          </div>

          <ul className="mt-6 space-y-3 text-sm text-ink">
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-verified" />
              Paid securely through Stripe. The seller is only paid out after a verified order.
            </li>
            <li className="flex items-start gap-3">
              <Truck className="mt-0.5 size-4 shrink-0 text-verified" />
              Track the order from payment to delivery, then leave a review.
            </li>
          </ul>

          <section className="mt-10 border-t border-line pt-8">
            <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">
              Description
            </h2>
            <p className="mt-3 leading-relaxed whitespace-pre-line text-ink">
              {listing.description}
            </p>
          </section>

          {listing.seller && (
            <section className="mt-8 rounded-2xl border border-line bg-surface p-5">
              <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">Sold by</h2>
              <div className="mt-4 flex items-center gap-4">
                <Avatar
                  user={{
                    name: listing.seller.businessName ?? listing.seller.name,
                    email: '',
                    image: listing.seller.image,
                  }}
                  className="size-14 text-base"
                />
                <div className="min-w-0">
                  <Link
                    href={`/sellers/${listing.seller.id}`}
                    className="block truncate font-semibold text-ink hover:text-accent-text hover:underline"
                  >
                    {listing.seller.businessName ?? listing.seller.name}
                  </Link>
                  <p className="text-sm text-muted">
                    Member since {formatMonthYear(listing.seller.memberSince)}
                  </p>
                  {listing.seller.rating?.average ? (
                    <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                      <StarRating rating={listing.seller.rating.average} size="sm" />
                      {listing.seller.rating.average} ({listing.seller.rating.count})
                    </p>
                  ) : null}
                </div>
                {listing.seller.verified && (
                  <Badge tone="verified" className="ml-auto shrink-0">
                    <ShieldCheck className="size-3.5" />
                    Verified
                  </Badge>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      {reviews && reviews.items.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            What buyers say about this seller
          </h2>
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
      {listing.category && (
        <Suspense fallback={null}>
          <SimilarListings categorySlug={listing.category.slug} excludeId={listing.id} />
        </Suspense>
      )}
    </Container>
  );
}
