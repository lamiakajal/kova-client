'use client';

import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[70vh] items-center py-20 sm:py-28">
      <Container className="max-w-xl text-center">
        <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Something went wrong
        </h1>
        <p className="mt-4 text-muted">
          An unexpected error occurred. Try again, or head back to the homepage.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <Link href="/" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            Back to homepage
          </Link>
        </div>
      </Container>
    </section>
  );
}
