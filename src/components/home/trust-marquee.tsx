import { Sparkle } from 'lucide-react';

const phrases = [
  'Verified sellers',
  'Moderated listings',
  'Secure Stripe checkout',
  'Honest community reviews',
  'AI shopping concierge',
  'Buyers and sellers worldwide',
];

/** A slow, endless ticker of Kova's promises. Pauses on hover. */
export function TrustMarquee() {
  const items = [...phrases, ...phrases];

  return (
    <div
      className="marquee overflow-hidden border-b border-line bg-wash py-4"
      aria-label="Why people trust Kova"
    >
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {items.map((phrase, index) => (
              <li
                key={`${phrase}-${index}`}
                className="flex items-center gap-6 pr-6 text-sm font-medium tracking-wide whitespace-nowrap text-ink"
              >
                {phrase}
                <Sparkle className="size-3.5 fill-accent text-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="sr-only">{phrases.join('. ')}.</p>
    </div>
  );
}
