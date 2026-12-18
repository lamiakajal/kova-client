import { Heart } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ListingGrid } from '@/components/listings/listing-grid';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { requireSession } from '@/lib/session';
import type { Listing } from '@/lib/types';

export const metadata: Metadata = { title: 'Wishlist', robots: { index: false } };

export default async function WishlistPage() {
  const session = await requireSession();
  if (session.user.role === 'admin') redirect('/dashboard/admin');

  const { items } = await serverApiGet<{ items: Listing[] }>('/wishlist');

  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-serif text-5xl leading-tight tracking-tight text-ink sm:text-6xl">
          Wishlist
        </h1>
        <p className="mt-4 text-muted">Pieces you have saved to come back to.</p>
      </header>

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Nothing saved yet"
          description="Tap the heart on any listing to keep it here."
          action={
            <Link href="/listings" className={buttonVariants({ variant: 'secondary' })}>
              Browse listings
            </Link>
          }
        />
      ) : (
        <ListingGrid listings={items} />
      )}
    </Container>
  );
}
