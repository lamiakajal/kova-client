import Link from 'next/link';
import { Suspense } from 'react';
import { CategoryPillsSection } from '@/components/home/category-pills-section';
import { CtaSection } from '@/components/home/cta-section';
import { FeaturedListings } from '@/components/home/featured-listings';
import { Hero } from '@/components/home/hero';
import { HowItWorks } from '@/components/home/how-it-works';
import { TrustMarquee } from '@/components/home/trust-marquee';
import { Faq } from '@/components/home/faq';
import { ShopByCondition } from '@/components/home/shop-by-condition';
import { PopularCategories } from '@/components/home/popular-categories';
import { SectionHeading } from '@/components/home/section-heading';
import { Testimonials } from '@/components/home/testimonials';
import { WhyKova } from '@/components/home/why-kova';
import { ListingGridSkeleton } from '@/components/listings/listing-grid';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Skeleton } from '@/components/ui/skeleton';

export const maxDuration = 60;

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <Suspense fallback={<div aria-hidden="true" className="h-[4.6rem] border-b border-line" />}>
        <CategoryPillsSection />
      </Suspense>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Featured"
            title="Hand-picked listings"
            description="Recently approved pieces from verified sellers."
            action={
              <Link
                href="/listings"
                className={buttonVariants({ variant: 'secondary', size: 'md' })}
              >
                View all listings
              </Link>
            }
          />
          <Suspense fallback={<ListingGridSkeleton count={8} />}>
            <FeaturedListings />
          </Suspense>
        </Container>
      </section>

      <HowItWorks />
      <ShopByCondition />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Categories"
            title="Popular categories"
            description="Start with what people are looking for most."
            action={
              <Link
                href="/categories"
                className={buttonVariants({ variant: 'secondary', size: 'md' })}
              >
                All categories
              </Link>
            }
          />
          <Suspense
            fallback={
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }, (_, index) => (
                  <Skeleton key={index} className="aspect-[4/5] rounded-2xl" />
                ))}
              </div>
            }
          >
            <PopularCategories />
          </Suspense>
        </Container>
      </section>

      <WhyKova />
      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>
      <Faq />
      <CtaSection />
    </>
  );
}
