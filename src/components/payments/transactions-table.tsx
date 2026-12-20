import Link from 'next/link';
import { StatusBadge } from '@/components/ui/badge';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { formatDateTime, formatMoney } from '@/lib/format';
import type { Transaction } from '@/lib/types';

interface TransactionsTableProps {
  transactions: Transaction[];
  /** Which counterpart columns to show. */
  perspective: 'buyer' | 'seller' | 'admin';
  orderBase?: string;
}

export function TransactionsTable({
  transactions,
  perspective,
  orderBase,
}: TransactionsTableProps) {
  return (
    <Table className="min-w-[56rem]">
      <THead>
        <Tr>
          <Th>Transaction</Th>
          <Th>Item</Th>
          {perspective !== 'seller' && <Th>Seller</Th>}
          {perspective !== 'buyer' && <Th>Buyer</Th>}
          <Th>Amount</Th>
          <Th>Method</Th>
          <Th>Status</Th>
          <Th>Date</Th>
        </Tr>
      </THead>
      <tbody>
        {transactions.map((transaction) => (
          <Tr key={transaction.id}>
            <Td>
              {orderBase ? (
                <Link
                  href={`${orderBase}/${transaction.orderId}`}
                  className="font-mono text-xs hover:underline"
                >
                  {transaction.transactionId}
                </Link>
              ) : (
                <span className="font-mono text-xs">{transaction.transactionId}</span>
              )}
            </Td>
            <Td className="max-w-48 truncate">{transaction.listingTitle}</Td>
            {perspective !== 'seller' && (
              <Td className="max-w-36 truncate">{transaction.seller.name}</Td>
            )}
            {perspective !== 'buyer' && (
              <Td className="max-w-36 truncate">{transaction.buyer.name}</Td>
            )}
            <Td className="font-medium whitespace-nowrap">{formatMoney(transaction.amount)}</Td>
            <Td className="capitalize">{transaction.method ?? 'card'}</Td>
            <Td>
              <StatusBadge status={transaction.status} />
            </Td>
            <Td className="whitespace-nowrap text-muted">
              {formatDateTime(transaction.paidAt ?? transaction.createdAt)}
            </Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}
