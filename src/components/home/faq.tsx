import { Plus } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from './section-heading';

const questions = [
  {
    question: 'How do I become a seller?',
    answer:
      'Register and choose "I want to Sell", or apply from your dashboard if you already have an account. An administrator reviews every application before you can create listings.',
  },
  {
    question: 'Why is my listing not visible yet?',
    answer:
      'New and edited listings are reviewed first. Once an administrator approves it, the listing appears on the marketplace and you receive a notification.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Checkout runs on Stripe. The price is always read from our database, and your order is only marked as paid after the payment has been verified on the server.',
  },
  {
    question: 'What happens after I pay?',
    answer:
      'The seller sees your order, ships the item and marks it as shipped. When it arrives, you confirm delivery, and you can then leave a review for the seller.',
  },
  {
    question: 'Can I leave a review?',
    answer:
      'Yes. Reviews are available once an order is delivered, and each order can be reviewed once. This keeps ratings honest.',
  },
  {
    question: 'What can Kova Concierge do?',
    answer:
      'Describe what you are looking for, for example a used camera under a budget, and the concierge searches real listings. It never invents items, prices or availability.',
  },
];

export function Faq() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description="The basics of buying and selling on Kova."
        />
        <Reveal>
          <div className="mx-auto max-w-3xl divide-y divide-line rounded-2xl border border-line bg-surface">
            {questions.map((item) => (
              <details key={item.question} className="group px-6 py-5 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
