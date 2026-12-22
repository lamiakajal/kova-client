import { ArrowUpRight, Recycle, Sparkles, Tag, Wrench } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from './section-heading';

const conditions = [
  {
    value: 'new',
    title: 'New',
    description: 'Unused items, often still in their original packaging.',
    icon: Tag,
  },
  {
    value: 'like-new',
    title: 'Like new',
    description: 'Barely used and in excellent shape, with no visible wear.',
    icon: Sparkles,
  },
  {
    value: 'used',
    title: 'Used',
    description: 'Pre-loved and fully working, priced for everyday value.',
    icon: Recycle,
  },
  {
    value: 'refurbished',
    title: 'Refurbished',
    description: 'Restored and tested so they work the way they should.',
    icon: Wrench,
  },
];

export function ShopByCondition() {
  return (
    <section className="border-y border-line bg-wash py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Condition"
          title="Shop by condition"
          description="Every listing states its condition clearly. Start with the standard you prefer."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {conditions.map((item, index) => (
            <Reveal key={item.value} delay={index * 0.06} className="h-full">
              <Link
                href={`/listings?condition=${item.value}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:bg-rose-soft"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-serif text-xl text-ink">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent-text">
                  Browse {item.title.toLowerCase()}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
