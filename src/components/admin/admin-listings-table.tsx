'use client';

import { Check, Star, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ListingImage } from '@/components/listings/listing-image';
import { StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/dialog';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { apiFetch } from '@/lib/api-client';
import { formatDate, formatPrice } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { Listing } from '@/lib/types';
import { cn } from '@/lib/utils';

export function AdminListingsTable({ listings }: { listings: Listing[] }) {
  const router = useRouter();
  const [rejecting, setRejecting] = useState<Listing | null>(null);

  async function moderate(listing: Listing, status: 'approved' | 'rejected', reason?: string) {
    try {
      await apiFetch(`/admin/listings/${listing.id}/status`, {
        method: 'PATCH',
        body: { status, reason },
      });
      notify.success(status === 'approved' ? 'Listing approved' : 'Listing rejected', {
        description: 'The seller has been notified.',
      });
      setRejecting(null);
      router.refresh();
    } catch (error) {
      notify.error('Could not update the listing', {
        description: error instanceof Error ? error.message : undefined,
      });
      setRejecting(null);
    }
  }

  async function toggleFeatured(listing: Listing) {
    try {
      await apiFetch(`/admin/listings/${listing.id}/featured`, {
        method: 'PATCH',
        body: { isFeatured: !listing.isFeatured },
      });
      notify.success(listing.isFeatured ? 'Removed from featured' : 'Listing featured');
      router.refresh();
    } catch (error) {
      notify.error('Could not change featured state', {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  }

  return (
    <>
      <Table className="min-w-[58rem]">
        <THead>
          <Tr>
            <Th>Listing</Th>
            <Th>Seller</Th>
            <Th>Price</Th>
            <Th>Status</Th>
            <Th>Created</Th>
            <Th className="text-right">Actions</Th>
          </Tr>
        </THead>
        <tbody>
          {listings.map((listing) => {
            const live = listing.status === 'approved' || listing.status === 'active';
            return (
              <Tr key={listing.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-subtle">
                      <ListingImage src={listing.images[0]} alt="" sizes="48px" />
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/listings/${listing.id}`}
                        className="block max-w-56 truncate font-medium hover:underline"
                      >
                        {listing.title}
                      </Link>
                      <p className="text-xs text-muted">{listing.category?.name}</p>
                    </div>
                  </div>
                </Td>
                <Td className="max-w-40 truncate">
                  {listing.seller?.businessName ?? listing.seller?.name ?? 'Unknown'}
                </Td>
                <Td className="font-medium whitespace-nowrap">{formatPrice(listing.price)}</Td>
                <Td>
                  <StatusBadge status={listing.status} />
                </Td>
                <Td className="whitespace-nowrap text-muted">{formatDate(listing.createdAt)}</Td>
                <Td>
                  <div className="flex justify-end gap-2">
                    {listing.status !== 'approved' && listing.status !== 'sold' && (
                      <Button size="sm" onClick={() => void moderate(listing, 'approved')}>
                        <Check />
                        Approve
                      </Button>
                    )}
                    {listing.status !== 'rejected' && listing.status !== 'sold' && (
                      <Button size="sm" variant="danger" onClick={() => setRejecting(listing)}>
                        <X />
                        Reject
                      </Button>
                    )}
                    {live && (
                      <Button
                        size="icon"
                        variant="secondary"
                        className="size-9"
                        aria-label={listing.isFeatured ? 'Remove from featured' : 'Feature listing'}
                        onClick={() => void toggleFeatured(listing)}
                      >
                        <Star className={cn(listing.isFeatured && 'fill-current text-verified')} />
                      </Button>
                    )}
                  </div>
                </Td>
              </Tr>
            );
          })}
        </tbody>
      </Table>

      <ConfirmDialog
        open={Boolean(rejecting)}
        title="Reject this listing?"
        description={
          <>
            The seller will see your reason next to{' '}
            <strong className="text-ink">{rejecting?.title}</strong>.
          </>
        }
        confirmLabel="Reject listing"
        tone="danger"
        withNote={{
          label: 'Reason',
          placeholder: 'e.g. Photos do not show the item clearly',
          required: true,
        }}
        onConfirm={(note) => (rejecting ? moderate(rejecting, 'rejected', note) : undefined)}
        onClose={() => setRejecting(null)}
      />
    </>
  );
}
