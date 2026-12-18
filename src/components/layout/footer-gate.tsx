'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Dashboards use the full viewport, so the marketing footer is hidden there. */
export function FooterGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith('/dashboard')) return null;
  return <>{children}</>;
}
