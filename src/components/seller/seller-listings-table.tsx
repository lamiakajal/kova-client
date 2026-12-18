'use client';

import { Pencil, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ListingImage } from '@/components/listings/listing-image';
import { StatusBadge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/dialog';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { apiFetch } from '@/lib/api-client';
import { formatDate, formatPrice } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { Listing } from '@/lib/types';

export function SellerListingsTable({ listings }: { listings: Listing[] }) {
  const router = useRouter();
  const [target, setTarget] = useState<Listing | null>(null);

  async function handleDelete() {
    if (!target) return;
    try {
      await apiFetch(`/seller/listings/${target.id}`, { method: 'DELETE' });
      notify.success('Listing deleted', { description: `"${target.title}" was removed.` });
      setTarget(null);
      router.refresh();
    } catch (error) {
      notify.error('Could not delete the listing', {
        description: error instanceof Error ? error.message : undefined,
      });
      setTarget(null);
    }
  }

  return (
    <>
      <Table>
        <THead>
          <Tr>
            <Th>Listing</Th>
            <Th>Price</Th>
            <Th>Status</Th>
            <Th>Views</Th>
            <Th>Created</Th>
            <Th className="text-right">Actions</Th>
          </Tr>
        </THead>
        <tbody>
          {listings.map((listing) => (
            <Tr key={listing.id}>
              <Td>
                <div className="flex items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-subtle">
                    <ListingImage src={listing.images[0]} alt="" sizes="48px" />
                  </div>
                  <div className="min-w-0">
                    <p className="max-w-56 truncate font-medium">{listing.title}</p>
                    {listing.status === 'rejected' && listing.rejectionReason && (
                      <p className="max-w-56 truncate text-xs text-danger">
                        {listing.rejectionReason}
                      </p>
                    )}
                  </div>
                </div>
              </Td>
              <Td className="font-medium whitespace-nowrap">{formatPrice(listing.price)}</Td>
              <Td>
                <StatusBadge status={listing.status} />
              </Td>
              <Td>{listing.views}</Td>
              <Td className="whitespace-nowrap text-muted">{formatDate(listing.createdAt)}</Td>
              <Td>
                <div className="flex justify-end gap-2">
                  <Link
                    href={`/dashboard/seller/listings/${listing.id}/edit`}
                    aria-label={`Edit ${listing.title}`}
                    className={buttonVariants({
                      variant: 'secondary',
                      size: 'icon',
                      className: 'size-9',
                    })}
                  >
                    <Pencil />
                  </Link>
                  <button
                    type="button"
                    aria-label={`Delete ${listing.title}`}
                    onClick={() => setTarget(listing)}
                    className={buttonVariants({
                      variant: 'danger',
                      size: 'icon',
                      className: 'size-9',
                    })}
                  >
                    <Trash2 />
                  </button>
                </div>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete this listing?"
        description={
          <>
            <strong className="text-ink">{target?.title}</strong> will be removed from the
            marketplace. Past order records are never affected.
          </>
        }
        confirmLabel="Delete listing"
        tone="danger"
        onConfirm={handleDelete}
        onClose={() => setTarget(null)}
      />
    </>
  );
}
