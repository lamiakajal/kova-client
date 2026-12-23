import { BadgeCheck, Lock, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui/container';

interface AuthShellProps {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}

const promises = [
  { icon: ShieldCheck, text: 'Every seller is verified by our team' },
  { icon: BadgeCheck, text: 'Every listing is reviewed before it goes live' },
  { icon: Lock, text: 'Payments are protected by Stripe' },
];

/**
 * Sign-in and sign-up frame. On desktop it is an editorial split: a photo with Kova's promises on
 * the left and a compact form on the right. On mobile it collapses to just the form.
 */
export function AuthShell({ title, description, children, footer }: AuthShellProps) {
  return (
    <section className="flex min-h-[calc(100dvh-4rem)] items-center py-8 sm:py-12">
      <Container className="max-w-5xl">
        <div className="grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-[1fr_1.05fr]">
          <aside className="relative hidden min-h-[34rem] lg:block">
            <Image
              src="/images/hero/vintage-furniture.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 480px, 0px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c1210]/90 via-[#1c1210]/35 to-[#1c1210]/10" />
            <div className="absolute inset-x-0 bottom-0 p-9 text-white">
              <p className="font-serif text-3xl leading-tight">
                Pre-owned, <em className="text-[#f0b39e]">perfectly</em> placed.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white/90">
                {promises.map((item) => (
                  <li key={item.text} className="flex items-center gap-3">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                      <item.icon className="size-4" aria-hidden="true" />
                    </span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex items-center p-6 sm:p-10 lg:p-12">
            <div className="mx-auto w-full max-w-md">
              <h1 className="font-serif text-4xl leading-tight tracking-tight text-ink sm:text-[2.6rem]">
                {title}
              </h1>
              <p className="mt-3 text-sm text-muted sm:text-base">{description}</p>
              <div className="mt-8">{children}</div>
              <p className="mt-8 text-center text-sm text-muted">{footer}</p>
              <p className="mt-3 text-center text-xs text-muted">
                By continuing you agree to our{' '}
                <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
                  Terms
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
