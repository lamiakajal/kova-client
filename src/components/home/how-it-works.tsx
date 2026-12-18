import { PackageCheck, Search, ShieldCheck, UserPlus } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from './section-heading';

const steps = [
  {
    icon: UserPlus,
    title: 'Create your account',
    description:
      'Sign up as a buyer in seconds, or apply as a seller and get verified by our team.',
  },
  {
    icon: Search,
    title: 'List or browse',
    description:
      'Sellers publish moderated listings. Buyers search by category, price, condition and place.',
  },
  {
    icon: ShieldCheck,
    title: 'Complete a secure transaction',
    description:
      'Pay through Stripe Checkout. Payments are verified on our servers before an order is confirmed.',
  },
  {
    icon: PackageCheck,
    title: 'Receive and review',
    description: 'Confirm delivery, then leave a review so the next buyer knows who to trust.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-line bg-wash py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How Kova works"
          title="Four steps from listing to doorstep"
          description="A simple, protected process for buyers and sellers around the world."
        />

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <li className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/50">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <step.icon className="size-5" />
                  </span>
                  <span className="font-serif text-4xl text-accent/40">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
