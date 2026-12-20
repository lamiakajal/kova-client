import type { ReactNode } from 'react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
}

/** Shared header for About, Contact and the legal pages. */
export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 opacity-50" />
        <div className="absolute -top-32 right-0 size-[28rem] rounded-full bg-accent/15 blur-[100px]" />
      </div>
      <Container className="max-w-4xl py-16 text-center sm:py-24">
        <Reveal>
          <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-balance text-ink sm:text-6xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
            {description}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
