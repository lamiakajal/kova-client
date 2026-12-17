import { ArrowRight, BadgeCheck, Lock } from 'lucide-react';
import Link from 'next/link';
import { LogoMark } from '@/components/brand/logo';
import { ListingImage } from '@/components/listings/listing-image';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';

const assurances = ['Verified sellers', 'Moderated listings', 'Secure payments'];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pr-4 pl-1.5 text-xs font-medium text-muted">
              <LogoMark className="size-6 rounded-full" loop />A global marketplace for pre-owned
              goods
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-5xl leading-[1.04] tracking-tight text-balance text-ink sm:text-6xl lg:text-7xl">
              Pre-owned, <em className="italic">perfectly</em> placed.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
              Buy and sell quality second-hand goods with people you can trust. Every seller is
              verified, every listing is reviewed, and every payment is protected.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/register?type=sell" className={buttonVariants({ size: 'lg' })}>
                Start Selling
              </Link>
              <Link
                href="/listings"
                className={buttonVariants({ variant: 'secondary', size: 'lg' })}
              >
                Explore Listings
                <ArrowRight />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
              {assurances.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <BadgeCheck className="size-4 text-verified" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={28} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-subtle sm:aspect-[5/6] lg:aspect-[4/5]">
            <ListingImage
              src="/images/hero/hero.jpg"
              alt="A curated selection of pre-owned goods"
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
            />
          </div>

          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 pr-5 shadow-[0_8px_30px_rgb(0_0_0/0.08)] sm:-left-6 dark:shadow-[0_8px_30px_rgb(0_0_0/0.5)]">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-verified-soft text-verified">
              <BadgeCheck className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Verified seller</p>
              <p className="text-xs text-muted">Approved by our team</p>
            </div>
          </div>

          <div className="absolute top-5 -right-2 hidden items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 pr-5 shadow-[0_8px_30px_rgb(0_0_0/0.08)] sm:flex lg:-right-6 dark:shadow-[0_8px_30px_rgb(0_0_0/0.5)]">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-success-soft text-success">
              <Lock className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Secure checkout</p>
              <p className="text-xs text-muted">Protected by Stripe</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
