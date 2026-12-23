'use client';

import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { notify } from '@/lib/notify';

/** Uses the device share sheet when there is one, and copies the link otherwise. */
export function ShareButton({ title }: { title: string }) {
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // The person closed the share sheet. Nothing to do.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      notify.success('Link copied', { description: 'Paste it anywhere to share this listing.' });
    } catch {
      notify.error('Could not copy the link');
    }
  }

  return (
    <Button type="button" variant="secondary" size="lg" onClick={share}>
      <Share2 />
      Share
    </Button>
  );
}
