import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui/container';

interface AuthShellProps {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthShell({ title, description, children, footer }: AuthShellProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container className="max-w-xl">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10">
          <h1 className="font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-muted sm:text-base">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="mt-6 text-center text-sm text-muted">{footer}</p>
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
      </Container>
    </section>
  );
}
