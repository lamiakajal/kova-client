import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/dashboard/page-header';
import { Avatar } from '@/components/layout/user-menu';
import { OrdersTable } from '@/components/orders/orders-table';
import { Badge, StatusBadge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { ApiError } from '@/lib/api-error';
import { serverApiGet } from '@/lib/api-server';
import { formatDate, formatPrice } from '@/lib/format';
import { requireRole } from '@/lib/session';
import type { Listing, Order } from '@/lib/types';

export const metadata: Metadata = { title: 'Account details' };

interface Details {
  user: {
    id: string;
    name: string;
    email: string;
    image: string | null;
    phone: string | null;
    address: string | null;
    role: string;
    sellerStatus: string | null;
    businessName: string | null;
    isBanned: boolean;
    createdAt: string;
  };
  listingCount: number;
  purchases: Order[];
  sales: Order[];
}

export default async function AccountDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole('admin');
  const { id } = await params;

  const data = await serverApiGet<Details>(`/admin/users/${encodeURIComponent(id)}`).catch(
    (error) => {
      if (error instanceof ApiError && [400, 404].includes(error.status)) notFound();
      throw error;
    },
  );
  const { user } = data;
  const sellerListings =
    user.role === 'seller'
      ? await serverApiGet<{ items: Listing[] }>(
          `/admin/listings?sellerId=${encodeURIComponent(id)}&limit=50`,
        )
          .then((result) => result.items)
          .catch(() => [])
      : [];

  return (
    <div>
      <Link
        href="/dashboard/admin/users"
        className="mb-4 inline-block text-sm text-muted hover:text-ink"
      >
        &larr; Back to users
      </Link>
      <PageHeader title={user.name} description={user.email} />

      <Card>
        <CardContent className="flex flex-col gap-6 pt-5 sm:flex-row sm:items-center sm:pt-6">
          <Avatar user={user} className="size-20 text-xl" />
          <dl className="grid flex-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-muted">Role</dt>
              <dd className="mt-1 flex items-center gap-2 text-ink capitalize">
                {user.role}
                {user.sellerStatus && <StatusBadge status={user.sellerStatus} />}
                {user.isBanned && <Badge tone="danger">Banned</Badge>}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Joined</dt>
              <dd className="mt-1 text-ink">{formatDate(user.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-muted">Phone</dt>
              <dd className="mt-1 text-ink">{user.phone || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="text-muted">Address</dt>
              <dd className="mt-1 text-ink">{user.address || 'Not provided'}</dd>
            </div>
            {user.role === 'seller' && (
              <>
                <div>
                  <dt className="text-muted">Business</dt>
                  <dd className="mt-1 text-ink">{user.businessName || 'Not provided'}</dd>
                </div>
                <div>
                  <dt className="text-muted">Listings</dt>
                  <dd className="mt-1 text-ink">{data.listingCount}</dd>
                </div>
              </>
            )}
          </dl>
        </CardContent>
      </Card>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-ink">Purchases</h2>
        {data.purchases.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-6 text-sm text-muted">
            No purchases yet.
          </p>
        ) : (
          <OrdersTable
            orders={data.purchases}
            viewer="admin"
            detailBase="/dashboard/admin/orders"
          />
        )}
      </section>

      {user.role === 'seller' && (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-ink">Listings</h2>
          {sellerListings.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line p-6 text-sm text-muted">
              No listings yet.
            </p>
          ) : (
            <Table>
              <THead>
                <Tr>
                  <Th>Listing</Th>
                  <Th>Price</Th>
                  <Th>Status</Th>
                  <Th>Views</Th>
                  <Th>Created</Th>
                </Tr>
              </THead>
              <tbody>
                {sellerListings.map((listing) => (
                  <Tr key={listing.id}>
                    <Td className="max-w-64 truncate font-medium">
                      <Link href={`/listings/${listing.id}`} className="hover:underline">
                        {listing.title}
                      </Link>
                    </Td>
                    <Td className="whitespace-nowrap">{formatPrice(listing.price)}</Td>
                    <Td>
                      <StatusBadge status={listing.status} />
                    </Td>
                    <Td>{listing.views}</Td>
                    <Td className="whitespace-nowrap text-muted">
                      {formatDate(listing.createdAt)}
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          )}
        </section>
      )}

      {user.role === 'seller' && (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-ink">Sales</h2>
          {data.sales.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line p-6 text-sm text-muted">
              No sales yet.
            </p>
          ) : (
            <OrdersTable orders={data.sales} viewer="admin" detailBase="/dashboard/admin/orders" />
          )}
        </section>
      )}
    </div>
  );
}
