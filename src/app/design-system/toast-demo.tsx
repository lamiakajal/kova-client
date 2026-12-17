'use client';

import { Button } from '@/components/ui/button';
import { notify } from '@/lib/notify';

export function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="secondary"
        onClick={() =>
          notify.success('Listing approved', { description: 'It is now visible to buyers.' })
        }
      >
        Success
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          notify.error('Payment failed', { description: 'Your card was not charged.' })
        }
      >
        Error
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          notify.warning('Pending review', { description: 'An admin will review this shortly.' })
        }
      >
        Warning
      </Button>
      <Button variant="secondary" onClick={() => notify.info('Order shipped')}>
        Info
      </Button>
    </div>
  );
}
