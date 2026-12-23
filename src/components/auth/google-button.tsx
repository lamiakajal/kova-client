'use client';

import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';
import { notify } from '@/lib/notify';

/** Shown only when Google sign-in is switched on with NEXT_PUBLIC_GOOGLE_AUTH=true. */
export function GoogleButton({ callbackURL = '/dashboard' }: { callbackURL?: string }) {
  const [busy, setBusy] = useState(false);

  if (process.env.NEXT_PUBLIC_GOOGLE_AUTH !== 'true') return null;

  async function signIn() {
    setBusy(true);
    const { error } = await authClient.signIn.social({ provider: 'google', callbackURL });
    if (error) {
      setBusy(false);
      notify.error('Google sign-in failed', { description: error.message });
    }
  }

  return (
    <div className="space-y-5">
      <Button type="button" variant="secondary" size="lg" className="w-full" onClick={signIn}>
        {busy ? (
          <Loader2 className="animate-spin" />
        ) : (
          <span aria-hidden="true" className="font-semibold">
            G
          </span>
        )}
        Continue with Google
      </Button>
      <div className="flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" />
        or use your email
        <span className="h-px flex-1 bg-line" />
      </div>
    </div>
  );
}
