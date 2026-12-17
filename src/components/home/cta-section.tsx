import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ListingImage } from '@/components/listings/listing-image';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';

export function CtaSection() {
  return (
    <section className="pb-4">
      <Container>
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl bg-primary text-primary-fg lg:grid-cols-[1.1fr_1fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <h2 className="font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
                Give what you no longer need a second life.
              </h2>
              <p className="mt-5 max-w-lg opacity-75">
                Join a community of verified sellers. List in minutes, reach buyers worldwide and
                get paid securely.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/register?type=sell"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary-fg px-8 text-base font-medium text-primary transition-opacity hover:opacity-90"
                >
                  Start Selling
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/listings"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-primary-fg/30 px-8 text-base font-medium transition-colors hover:bg-primary-fg/10"
                >
                  Explore Listings
                </Link>
              </div>
            </div>

            <div className="relative min-h-64 bg-ink/10 lg:min-h-full">
              <ListingImage
                src="/images/cta/cta.jpg"
                alt="A seller preparing an item for sale"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
