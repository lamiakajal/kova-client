'use client';

import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const RETRY_EVERY_MS = 6000;
const MAX_RETRIES = 15;

/** Shown while the free-tier API wakes up. Quietly refreshes the page until data arrives. */
export function WakingUp({ title, description }: { title: string; description: string }) {
  const router = useRouter();

  useEffect(() => {
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      router.refresh();
      if (attempts >= MAX_RETRIES) window.clearInterval(timer);
    }, RETRY_EVERY_MS);
    return () => window.clearInterval(timer);
  }, [router]);

  return (
    <div
      role="status"
      className="flex flex-col items-center rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center"
    >
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-subtle text-muted">
        <Loader2 className="size-5 animate-spin" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-serif text-xl text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
    </div>
  );
}
