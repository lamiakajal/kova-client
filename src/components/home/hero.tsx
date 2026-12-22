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
        {/* Warm ivory base with a soft cream-to-peach wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-canvas via-canvas to-peach/25" />
        <div className="dot-grid absolute inset-0 opacity-40" />

        {/* Oversized soft circles, cropped by the right edge, sitting behind the collage */}
        <div className="absolute top-10 -right-40 size-[30rem] rounded-full bg-peach/45 blur-2xl" />
        <div className="absolute top-[26rem] -right-24 size-72 rounded-full bg-beige/80 blur-xl" />
        <div className="absolute -top-24 right-1/3 size-80 rounded-full bg-accent/10 blur-[90px]" />
        <div className="absolute -bottom-28 -left-24 size-80 rounded-full bg-peach/30 blur-3xl" />

        {/* Botanical line art. Only shown where the page margin is wide enough to avoid the text */}
        <svg
          viewBox="0 0 120 380"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute top-24 -left-6 hidden h-[24rem] w-28 text-accent/35 2xl:block dark:text-peach/60"
        >
          <path d="M60 370C58 290 64 210 52 130 46 90 52 50 66 10" />
          {[
            [56, 320, -1],
            [60, 270, 1],
            [56, 220, -1],
            [58, 170, 1],
            [54, 120, -1],
            [60, 70, 1],
          ].map(([y0, y, side]) => (
            <g key={y}>
              <path
                d={`M${y0} ${y}c${side * 12} -6 ${side * 34} -8 ${side * 44} -30c${side * -22} 2 ${side * -40} 12 ${side * -44} 30z`}
              />
              <path d={`M${y0} ${y}c${side * 14} -8 ${side * 26} -16 ${side * 40} -28`} />
            </g>
          ))}
        </svg>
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
