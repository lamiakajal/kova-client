import type { Metadata } from 'next';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20 sm:py-28">
      <Container className="max-w-xl text-center">
        <p className="font-serif text-8xl leading-none text-ink sm:text-9xl">404</p>
        <h1 className="mt-6 text-xl font-semibold text-ink">This page could not be found</h1>
        <p className="mt-3 text-muted">
          The link may be broken, or the page may have been moved or removed.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ size: 'lg' })}>
            Back to homepage
          </Link>
          <Link href="/listings" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            Browse listings
          </Link>
        </div>
      </Container>
    </section>
  );
}
