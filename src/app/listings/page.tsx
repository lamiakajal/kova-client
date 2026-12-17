import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ListingGridSkeleton } from '@/components/listings/listing-grid';
import { ListingsBrowser } from '@/components/listings/listings-browser';
import { Container } from '@/components/ui/container';
import { parseSearchParams } from '@/lib/listing-search';

export const metadata: Metadata = {
  title: 'Browse Listings',
  description:
    'Search verified, moderated pre-owned listings by category, price, condition and location.',
};

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = parseSearchParams(await searchParams);

  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-serif text-5xl leading-tight tracking-tight text-ink sm:text-6xl">
          Browse listings
        </h1>
        <p className="mt-4 text-muted">
          Every listing is reviewed by our team and sold by a verified member of the community.
        </p>
      </header>

      <Suspense key={JSON.stringify(params)} fallback={<BrowserSkeleton />}>
        <ListingsBrowser basePath="/listings" params={params} />
      </Suspense>
    </Container>
  );
}

function BrowserSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr] xl:grid-cols-[19rem_1fr]">
      <div className="hidden h-[34rem] rounded-2xl border border-line bg-surface lg:block" />
      <ListingGridSkeleton count={6} columns="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" />
    </div>
  );
}
