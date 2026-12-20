import { ArrowRight, BadgeCheck, Camera, ClipboardCheck, Wallet } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PageHero } from '@/components/marketing/page-hero';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { getSession } from '@/lib/session';

export const metadata: Metadata = {
  title: 'Become a Seller',
  description:
    'Apply to sell on Kova. Get verified, list your pre-owned goods and reach buyers worldwide.',
};

const steps = [
  {
    icon: ClipboardCheck,
    title: 'Apply',
    text: 'Tell us about your shop and upload an ID or business document. It is stored privately.',
  },
  {
    icon: BadgeCheck,
    title: 'Get verified',
    text: 'An administrator reviews your application and you are notified of the decision.',
  },
  {
    icon: Camera,
    title: 'List your items',
    text: 'Add clear photos, an honest description, a price and a condition. Each listing is reviewed before it goes live.',
  },
  {
    icon: Wallet,
    title: 'Ship and get paid',
    text: 'When a buyer pays, you ship the item and mark it as shipped. The buyer confirms delivery.',
  },
];

export default async function BecomeSellerPage() {
  const session = await getSession();

  // Signed-in members go straight to the right place for their account.
  if (session) {
    const { role, sellerStatus } = session.user;
    if (role === 'admin') redirect('/dashboard/admin');
    if (role === 'seller' && sellerStatus === 'approved') redirect('/dashboard/seller');
    redirect('/dashboard/user/become-seller');
  }

  return (
    <>
      <PageHero
        eyebrow="Sell on Kova"
        title={
          <>
            Give your things a <em className="text-accent italic">second</em> home
          </>
        }
        description="Join a community of verified sellers. Create an account, apply once, and start reaching buyers around the world."
      />

      <Container className="py-16 sm:py-20">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07}>
              <li className="h-full rounded-2xl border border-line bg-surface p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <step.icon className="size-5" />
                  </span>
                  <span className="font-serif text-4xl text-accent/40">0{index + 1}</span>
                </div>
                <h2 className="mt-6 text-base font-semibold text-ink">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/register?type=sell" className={buttonVariants({ size: 'lg' })}>
            Create a seller account
            <ArrowRight />
          </Link>
          <Link
            href="/login?callbackUrl=/dashboard/user/become-seller"
            className={buttonVariants({ variant: 'secondary', size: 'lg' })}
          >
            I already have an account
          </Link>
        </div>
      </Container>
    </>
  );
}
