import { BadgeCheck, ClipboardCheck, CreditCard, MessageSquareText, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { cn } from '@/lib/utils';
import { SectionHeading } from './section-heading';

const benefits = [
  {
    icon: BadgeCheck,
    title: 'Verified sellers',
    description:
      'Every seller applies and is approved by an administrator before they can list anything.',
    span: 'lg:col-span-2',
  },
  {
    icon: ClipboardCheck,
    title: 'Moderated listings',
    description:
      'New listings are reviewed first, so what you see is genuine and accurately described.',
    span: 'lg:col-span-2',
  },
  {
    icon: CreditCard,
    title: 'Secure payments',
    description:
      'Checkout runs on Stripe, and amounts are always read from our database, never the browser.',
    span: 'lg:col-span-2',
  },
  {
    icon: MessageSquareText,
    title: 'Community reviews',
    description:
      'Only buyers with a delivered order can review, once per order, which keeps ratings honest.',
    span: 'lg:col-span-3',
  },
  {
    icon: Sparkles,
    title: 'AI shopping concierge',
    description:
      'Describe what you want in plain words and Kova Concierge finds matching listings.',
    span: 'lg:col-span-3',
  },
];

export function WhyKova() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Kova"
          title="Built on trust, from the first listing"
          description="The things that make second-hand shopping feel as safe as buying new."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.06} className={cn(benefit.span)}>
              <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-muted/50 sm:p-8">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-verified-soft text-verified transition-transform duration-300 group-hover:scale-110">
                  <benefit.icon className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
