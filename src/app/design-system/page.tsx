import type { Metadata } from 'next';
import { Badge, StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { ToastDemo } from './toast-demo';

export const metadata: Metadata = {
  title: 'Design System',
  robots: { index: false, follow: false },
};

const swatches = [
  { name: 'Canvas', className: 'bg-canvas' },
  { name: 'Surface', className: 'bg-surface' },
  { name: 'Subtle', className: 'bg-subtle' },
  { name: 'Line', className: 'bg-line' },
  { name: 'Ink', className: 'bg-ink' },
  { name: 'Muted', className: 'bg-muted' },
  { name: 'Verified', className: 'bg-verified' },
  { name: 'Accent', className: 'bg-accent' },
  { name: 'Badge', className: 'bg-verified-soft' },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10 first:border-t-0">
      <h2 className="mb-6 text-sm font-semibold tracking-wide text-muted uppercase">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <Container className="py-14">
      <h1 className="font-serif text-5xl tracking-tight text-ink sm:text-6xl">Design system</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Colour tokens, typography and core components that define the Kova interface in light and
        dark mode.
      </p>

      <div className="mt-10">
        <Section title="Colour">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {swatches.map((swatch) => (
              <div key={swatch.name}>
                <div className={`h-20 rounded-xl border border-line ${swatch.className}`} />
                <p className="mt-2 text-sm text-ink">{swatch.name}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Typography">
          <p className="font-serif text-5xl text-ink">Playfair Display for headlines</p>
          <p className="mt-4 text-lg text-ink">Inter for interface text, pricing and tables.</p>
          <p className="mt-1 text-sm text-muted">Secondary text uses the muted tone.</p>
        </Section>

        <Section title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Buy Now</Button>
            <Button variant="secondary">View Details</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="danger">Remove</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Section>

        <Section title="Badges">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="verified">Verified seller</Badge>
            <StatusBadge status="approved" />
            <StatusBadge status="paid" />
            <StatusBadge status="pending" />
            <StatusBadge status="shipped" />
            <StatusBadge status="rejected" />
            <StatusBadge status="cancelled" />
            <Badge>Like new</Badge>
          </div>
        </Section>

        <Section title="Inputs and cards">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <Input placeholder="Search listings" />
              <Input placeholder="Email address" type="email" />
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Vintage film camera</CardTitle>
                <CardDescription>Lisbon, Portugal</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <span className="text-lg font-semibold text-ink">$240</span>
                <Badge>Used</Badge>
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section title="Loading">
          <div className="grid gap-4 sm:grid-cols-3">
            <Skeleton className="h-40" />
            <Skeleton className="h-40" />
            <Skeleton className="h-40" />
          </div>
        </Section>

        <Section title="Notifications">
          <ToastDemo />
        </Section>
      </div>
    </Container>
  );
}
