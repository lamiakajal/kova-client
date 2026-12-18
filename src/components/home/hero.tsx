import { ArrowRight, BadgeCheck, Lock, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { LogoMark } from '@/components/brand/logo';
import { ListingImage } from '@/components/listings/listing-image';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { FloatingCard } from './floating-card';

const assurances = ['Verified sellers', 'Moderated listings', 'Secure payments'];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {/* Atmosphere: a soft accent glow and a faded dot grid behind the content. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 opacity-70" />
        <div className="absolute -top-32 -right-24 size-[34rem] rounded-full bg-accent/20 blur-[110px]" />
        <div className="absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-accent/10 blur-[110px]" />
      </div>

      <Container className="grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pr-4 pl-1.5 text-xs font-medium text-muted backdrop-blur">
              <LogoMark className="size-6 rounded-full" />A global marketplace for pre-owned goods
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight text-balance text-ink sm:text-6xl lg:text-[5.25rem]">
              Pre-owned, <em className="text-accent italic">perfectly</em> placed.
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
                  <BadgeCheck className="size-4 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={28} className="relative">
          {/* Offset frame gives the photograph depth without a heavy shadow. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border border-accent/40"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-subtle sm:aspect-[5/6] lg:aspect-[4/5]">
            <ListingImage
              src="/images/hero/hero.jpg"
              alt="A curated selection of pre-owned goods"
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
            />
          </div>

          <FloatingCard className="absolute -bottom-5 left-4 sm:-left-6">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
              <BadgeCheck className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Verified seller</p>
              <p className="text-xs text-muted">Approved by our team</p>
            </div>
          </FloatingCard>

          <FloatingCard delay={1.2} className="absolute top-5 -right-2 hidden sm:flex lg:-right-6">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-success-soft text-success">
              <Lock className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Secure checkout</p>
              <p className="text-xs text-muted">Protected by Stripe</p>
            </div>
          </FloatingCard>

          <FloatingCard delay={2.4} className="absolute right-6 -bottom-8 hidden lg:flex">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-pending-soft text-pending">
              <Sparkles className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">AI concierge</p>
              <p className="text-xs text-muted">Find it in seconds</p>
            </div>
          </FloatingCard>
        </Reveal>
      </Container>
    </section>
  );
}
