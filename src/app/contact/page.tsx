import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/marketing/contact-form';
import { PageHero } from '@/components/marketing/page-hero';
import { Card, CardContent } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/config/site';
import { getSession } from '@/lib/session';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Questions about an order, a listing or selling on Kova? Get in touch.',
};

export default async function ContactPage() {
  const session = await getSession();
  const { contact } = siteConfig;

  const details = [
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: 'Phone', value: contact.phone },
    { icon: MapPin, label: 'Where we are', value: contact.location },
    { icon: Clock, label: 'Response time', value: 'Usually within two business days' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We would love to hear from you"
        description="A question about an order, a listing or becoming a seller? Send us a note and a real person will reply."
      />

      <Container className="grid gap-10 py-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-20">
        <div className="space-y-6">
          <ul className="space-y-5">
            {details.map((item) => (
              <li key={item.label} className="flex gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm text-muted">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="font-medium text-ink hover:underline">
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-medium text-ink">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-line bg-subtle p-5 text-sm text-muted">
            Looking for a quick answer? Try <strong className="text-ink">Ask Kova</strong> in the
            corner of the page, or read how{' '}
            <Link href="/about" className="underline underline-offset-4 hover:text-ink">
              Kova keeps buyers and sellers safe
            </Link>
            .
          </div>
        </div>

        <Card>
          <CardContent className="pt-5 sm:pt-6">
            <ContactForm defaultName={session?.user.name} defaultEmail={session?.user.email} />
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
