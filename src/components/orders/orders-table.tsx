import Link from 'next/link';
import { ListingImage } from '@/components/listings/listing-image';
import { StatusBadge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { formatDate, formatMoney } from '@/lib/format';
import type { Order } from '@/lib/types';
import { DeliverButton, RefundButton, ShipButton } from './order-actions';

export type OrderViewer = 'buyer' | 'seller' | 'admin';

interface OrdersTableProps {
  orders: Order[];
  viewer: OrderViewer;
  /** Detail pages live at `${detailBase}/${order.id}`. */
  detailBase: string;
}

export const shortOrderId = (id: string) => `#${id.slice(-8).toUpperCase()}`;

export function OrdersTable({ orders, viewer, detailBase }: OrdersTableProps) {
  return (
    <Table className="min-w-[56rem]">
      <THead>
        <Tr>
          <Th>Order</Th>
          <Th>
            {viewer === 'buyer' ? 'Seller' : viewer === 'seller' ? 'Buyer' : 'Buyer / Seller'}
          </Th>
          <Th>Amount</Th>
          <Th>Payment</Th>
          <Th>Status</Th>
          <Th>Date</Th>
          <Th className="text-right">Actions</Th>
        </Tr>
      </THead>
      <tbody>
        {orders.map((order) => (
          <Tr key={order.id}>
            <Td>
              <div className="flex items-center gap-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-subtle">
                  <ListingImage src={order.listing.image ?? undefined} alt="" sizes="48px" />
                </div>
                <div className="min-w-0">
                  <p className="max-w-48 truncate font-medium">{order.listing.title}</p>
                  <p className="text-xs text-muted">{shortOrderId(order.id)}</p>
                </div>
              </div>
            </Td>
            <Td className="max-w-40 truncate">
              {viewer === 'buyer' && (order.seller?.businessName ?? order.seller?.name)}
              {viewer === 'seller' && order.buyer?.name}
              {viewer === 'admin' && (
                <>
                  <span className="block truncate">{order.buyer?.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {order.seller?.businessName ?? order.seller?.name}
                  </span>
                </>
              )}
            </Td>
            <Td className="font-medium whitespace-nowrap">{formatMoney(order.amount)}</Td>
            <Td>
              <StatusBadge status={order.paymentStatus} />
            </Td>
            <Td>
              <StatusBadge status={order.status} />
            </Td>
            <Td className="whitespace-nowrap text-muted">{formatDate(order.createdAt)}</Td>
            <Td>
              <div className="flex items-center justify-end gap-2">
                {viewer === 'seller' && order.status === 'confirmed' && (
                  <ShipButton orderId={order.id} size="sm" />
                )}
                {viewer === 'buyer' && order.status === 'shipped' && (
                  <DeliverButton orderId={order.id} size="sm" />
                )}
                {viewer === 'admin' &&
                  order.paymentStatus === 'paid' &&
                  order.status !== 'refunded' && <RefundButton orderId={order.id} size="sm" />}
                <Link
                  href={`${detailBase}/${order.id}`}
                  className={buttonVariants({ variant: 'secondary', size: 'sm' })}
                >
                  Details
                </Link>
              </div>
            </Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}
