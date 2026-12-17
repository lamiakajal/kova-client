import type { ReactNode } from 'react';
import { Container } from '@/components/ui/container';

interface AccountPanelProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function AccountPanel({ eyebrow, title, description, children }: AccountPanelProps) {
  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <p className="text-sm font-medium tracking-wide text-muted uppercase">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-muted">{description}</p>
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}
