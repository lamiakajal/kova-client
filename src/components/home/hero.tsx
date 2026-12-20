import { ArrowRight, BadgeCheck } from 'lucide-react';
import Link from 'next/link';
import { LogoMark } from '@/components/brand/logo';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { HeroCollage } from './hero-collage';

const assurances = ['Verified sellers', 'Moderated listings', 'Secure payments'];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-32 -right-24 size-[34rem] rounded-full bg-accent/15 blur-[110px]" />
      </div>

      <Container className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-24">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pr-4 pl-1.5 text-xs font-medium text-muted backdrop-blur">
              <LogoMark className="size-6" />A global marketplace for pre-owned goods
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-balance text-ink sm:text-6xl lg:text-[4.6rem]">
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

        <Reveal delay={0.12} y={24}>
          <HeroCollage />
        </Reveal>
      </Container>
    </section>
  );
}
