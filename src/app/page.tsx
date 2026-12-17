import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/config/site';

export default function HomePage() {
  return (
    <section className="py-20 sm:py-28 lg:py-36">
      <Container className="max-w-4xl text-center">
        <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-balance text-ink sm:text-6xl lg:text-7xl">
          {siteConfig.tagline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-pretty text-muted sm:text-lg">
          {siteConfig.description}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/become-seller" className={buttonVariants({ size: 'lg' })}>
            Start Selling
          </Link>
          <Link href="/listings" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            Explore Listings
            <ArrowRight />
          </Link>
        </div>
      </Container>
    </section>
  );
}
