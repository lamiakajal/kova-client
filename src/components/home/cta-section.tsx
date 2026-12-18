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
          <div className="relative isolate grid overflow-hidden rounded-3xl bg-cta-bg text-cta-fg lg:grid-cols-[1.1fr_1fr]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -top-24 -left-16 size-96 rounded-full bg-cta-glow/30 blur-[100px]" />
              <div className="dot-grid absolute inset-0 opacity-30 [--ink:#ffffff]" />
            </div>

            <div className="p-8 sm:p-12 lg:p-16">
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase opacity-80">
                <span aria-hidden="true" className="h-px w-8 bg-cta-glow" />
                Sell on Kova
              </p>
              <h2 className="font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
                Give what you no longer need a <em className="text-cta-glow italic">second</em>{' '}
                life.
              </h2>
              <p className="mt-5 max-w-lg opacity-75">
                Join a community of verified sellers. List in minutes, reach buyers worldwide and
                get paid securely.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/register?type=sell"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cta-fg px-8 text-base font-medium text-cta-bg transition-opacity hover:opacity-90"
                >
                  Start Selling
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/listings"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-cta-fg/30 px-8 text-base font-medium transition-colors hover:bg-cta-fg/10"
                >
                  Explore Listings
                </Link>
              </div>
            </div>

            <div className="relative min-h-64 lg:min-h-full">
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
