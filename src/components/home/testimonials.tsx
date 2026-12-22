import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { ReviewCard } from '@/components/reviews/review-card';
import { getTestimonials } from '@/lib/data';
import { SectionHeading } from './section-heading';

/** Real buyer reviews. Renders nothing until there are some worth showing. */
export async function Testimonials() {
  const items = await getTestimonials(6, { patient: true }).catch(() => []);
  if (items.length === 0) return null;

  return (
    <section className="border-y border-line bg-wash py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Community"
          title="What buyers are saying"
          description="Honest reviews from people who completed an order on Kova."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((review, index) => (
            <Reveal key={review.id} delay={(index % 3) * 0.06}>
              <ReviewCard
                rating={review.rating}
                comment={review.comment}
                author={review.reviewer}
                subject={review.listingTitle}
                date={review.createdAt}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
