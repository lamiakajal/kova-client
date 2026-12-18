'use client';

import { Loader2, PackageCheck, Truck, Undo2, XCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/dialog';
import { apiFetch } from '@/lib/api-client';
import { notify } from '@/lib/notify';

type Size = 'sm' | 'md';

/** Runs an order action, reports the outcome with a toast and refreshes the page data. */
function useOrderAction(successMessage: string, failureMessage: string) {
  const router = useRouter();

  return async (path: string, body?: unknown) => {
    try {
      await apiFetch(path, { method: 'POST', body });
      notify.success(successMessage);
      router.refresh();
      return true;
    } catch (error) {
      notify.error(failureMessage, {
        description: error instanceof Error ? error.message : undefined,
      });
      return false;
    }
  };
}

export function ShipButton({ orderId, size = 'md' }: { orderId: string; size?: Size }) {
  const run = useOrderAction('Marked as shipped', 'Could not update the order');
  const [busy, setBusy] = useState(false);

  return (
    <Button
      size={size}
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await run(`/seller/orders/${orderId}/ship`);
        setBusy(false);
      }}
    >
      {busy ? <Loader2 className="animate-spin" /> : <Truck />}
      Mark as shipped
    </Button>
  );
}

export function DeliverButton({ orderId, size = 'md' }: { orderId: string; size?: Size }) {
  const run = useOrderAction('Thanks for confirming', 'Could not update the order');
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button size={size} onClick={() => setOpen(true)}>
        <PackageCheck />
        Mark as delivered
      </Button>
      <ConfirmDialog
        open={open}
        title="Confirm delivery?"
        description="Only confirm once the item is in your hands and matches the listing. This unlocks your review."
        confirmLabel="Yes, I received it"
        onConfirm={async () => {
          await run(`/orders/${orderId}/deliver`);
          setOpen(false);
        }}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

export function CancelOrderButton({ orderId, size = 'md' }: { orderId: string; size?: Size }) {
  const run = useOrderAction('Order cancelled', 'Could not cancel the order');
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button size={size} variant="secondary" onClick={() => setOpen(true)}>
        <XCircle />
        Cancel order
      </Button>
      <ConfirmDialog
        open={open}
        title="Cancel this order?"
        description="You have not been charged. The item will be available to other buyers again."
        confirmLabel="Cancel order"
        tone="danger"
        onConfirm={async () => {
          await run(`/orders/${orderId}/cancel`);
          setOpen(false);
        }}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

export function RefundButton({ orderId, size = 'md' }: { orderId: string; size?: Size }) {
  const run = useOrderAction('Order refunded', 'Could not refund the order');
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button size={size} variant="danger" onClick={() => setOpen(true)}>
        <Undo2 />
        Refund
      </Button>
      <ConfirmDialog
        open={open}
        title="Refund this order?"
        description="The full amount returns to the buyer through Stripe and the listing goes back on sale."
        confirmLabel="Refund order"
        tone="danger"
        withNote={{ label: 'Reason (optional)', placeholder: 'e.g. Item was not as described' }}
        onConfirm={async (note) => {
          await run(`/admin/orders/${orderId}/refund`, { reason: note });
          setOpen(false);
        }}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
