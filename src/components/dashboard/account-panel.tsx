import type { ReactNode } from 'react';
import { PageHeader } from './page-header';

interface AccountPanelProps {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
}

/** Standard header plus content area used by dashboard overview pages. */
export function AccountPanel({ eyebrow, title, description, children }: AccountPanelProps) {
  return (
    <div>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-verified uppercase">
          {eyebrow}
        </p>
      )}
      <PageHeader title={title} description={description} />
      {children}
    </div>
  );
}
