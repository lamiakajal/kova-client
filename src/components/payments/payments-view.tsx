import { CreditCard, Receipt, Undo2, Wallet } from 'lucide-react';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { StatCard } from '@/components/dashboard/stat-card';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { EmptyState } from '@/components/ui/empty-state';
import { formatMoney } from '@/lib/format';
import type { TransactionsResponse } from '@/lib/types';
import { TransactionsTable } from './transactions-table';

interface PaymentsViewProps {
  data: TransactionsResponse;
  basePath: string;
  status?: string;
  perspective: 'buyer' | 'seller' | 'admin';
  orderBase: string;
  extraQuery?: Record<string, string | undefined>;
  labels: { paid: string; refunded: string };
}

/** Summary cards, status filter and table shared by every payment history page. */
export function PaymentsView({
  data,
  basePath,
  status,
  perspective,
  orderBase,
  extraQuery,
  labels,
}: PaymentsViewProps) {
  return (
    <div>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label={labels.paid} value={formatMoney(data.summary.paid)} icon={Wallet} />
        <StatCard label={labels.refunded} value={formatMoney(data.summary.refunded)} icon={Undo2} />
        <StatCard label="Awaiting payment" value={String(data.summary.pending)} icon={CreditCard} />
      </div>

      <StatusTabs
        basePath={basePath}
        current={status}
        tabs={[
          { value: '', label: 'All' },
          { value: 'paid', label: 'Paid' },
          { value: 'pending', label: 'Pending' },
          { value: 'failed', label: 'Failed' },
          { value: 'refunded', label: 'Refunded' },
        ]}
      />

      {data.items.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="No transactions"
          description="Payments will appear here as they happen."
        />
      ) : (
        <>
          <TransactionsTable
            transactions={data.items}
            perspective={perspective}
            orderBase={orderBase}
          />
          <ListPagination
            basePath={basePath}
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            query={{ status, ...extraQuery }}
          />
        </>
      )}
    </div>
  );
}
