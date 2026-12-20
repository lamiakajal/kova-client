import { ArrowRight, BadgeCheck, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ListingImage } from '@/components/listings/listing-image';
import { PageHero } from '@/components/marketing/page-hero';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Kova is a global marketplace that makes buying and selling pre-owned goods feel trustworthy.',
};

const values = [
  {
    icon: ShieldCheck,
    title: 'Trust comes first',
    text: 'Sellers are verified by a person, listings are reviewed before they go live, and payments are confirmed on our servers.',
  },
  {
    icon: BadgeCheck,
    title: 'Honest condition',
    text: 'Clear photos, plain-language conditions and reviews from real buyers, so what you see is what arrives.',
  },
  {
    icon: Leaf,
    title: 'Made to be reused',
    text: 'Every item that finds a second home is one less item made, shipped and thrown away.',
  },
];

const promises = [
  'Every seller applies and is approved by an administrator before listing.',
  'Every listing is moderated, and edited listings are reviewed again.',
  'Payments run through Stripe and are verified server-side before an order is confirmed.',
  'Only buyers with a delivered order can leave a review, once per order.',
  'Kova Concierge helps you search, but only ever shows listings that really exist.',
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kova"
        title={
          <>
            Second-hand, <em className="text-accent italic">first-rate</em>.
          </>
        }
        description="Kova is a global marketplace for pre-owned goods, built so that buying from a stranger feels as safe as buying from a shop you know."
      />

      <section className="py-20 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl border border-line bg-subtle">
              <ListingImage
                src="/images/hero/vintage-furniture.jpg"
                alt="A walnut lounge chair in warm sunlight"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
              Our story
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              Born from messy buy-and-sell groups
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                Great things get passed on every day, but the places where it happens are chaotic:
                unverified sellers, no real search, risky payments and nobody accountable when
                something goes wrong.
              </p>
              <p>
                Kova brings it into one calm, organised place. Verified sellers, moderated listings,
                searchable categories, secure checkout and honest reviews, for people anywhere in
                the world.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-wash py-20 sm:py-24">
        <Container>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              What we believe
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-surface p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <value.icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
              Our promises
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              How we keep Kova safe
            </h2>
            <p className="mt-5 text-muted">
              Trust is not a slogan here. It is built into how every listing, payment and review
              works.
            </p>
          </div>
          <ul className="space-y-4">
            {promises.map((promise, index) => (
              <Reveal key={promise} delay={index * 0.05}>
                <li className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                  <Sparkles className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span className="text-ink">{promise}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pb-4">
        <Container>
          <div className="rounded-3xl bg-cta-bg px-8 py-14 text-center text-cta-fg sm:px-12">
            <h2 className="font-serif text-4xl tracking-tight text-balance sm:text-5xl">
              Ready to find your next favourite thing?
            </h2>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/listings"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cta-fg px-8 text-base font-medium text-cta-bg transition-opacity hover:opacity-90"
              >
                Explore Listings
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/become-seller"
                className="inline-flex h-12 items-center justify-center rounded-full border border-cta-fg/30 px-8 text-base font-medium transition-colors hover:bg-cta-fg/10"
              >
                Become a Seller
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
