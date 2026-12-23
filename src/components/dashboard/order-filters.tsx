import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';

export const paymentStatusOptions = ['unpaid', 'paid', 'failed', 'refunded'] as const;

interface OrderFiltersProps {
  basePath: string;
  status?: string;
  search?: string;
  paymentStatus?: string;
  from?: string;
  to?: string;
}

/** Search and filter bar for the admin orders list. Works as a plain GET form. */
export function OrderFilters({
  basePath,
  status,
  search,
  paymentStatus,
  from,
  to,
}: OrderFiltersProps) {
  return (
    <form
      method="get"
      action={basePath}
      className="mb-6 grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_auto]"
    >
      {status && <input type="hidden" name="status" value={status} />}
      <div>
        <label htmlFor="order-search" className="mb-1.5 block text-xs font-medium text-muted">
          Search
        </label>
        <Input
          id="order-search"
          name="search"
          defaultValue={search}
          placeholder="Order ID, listing, buyer or seller"
        />
      </div>
      <div>
        <label htmlFor="order-payment" className="mb-1.5 block text-xs font-medium text-muted">
          Payment
        </label>
        <Select id="order-payment" name="paymentStatus" defaultValue={paymentStatus ?? ''}>
          <option value="">All payments</option>
          {paymentStatusOptions.map((value) => (
            <option key={value} value={value} className="capitalize">
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <label htmlFor="order-from" className="mb-1.5 block text-xs font-medium text-muted">
          From
        </label>
        <Input id="order-from" name="from" type="date" defaultValue={from} />
      </div>
      <div>
        <label htmlFor="order-to" className="mb-1.5 block text-xs font-medium text-muted">
          To
        </label>
        <Input id="order-to" name="to" type="date" defaultValue={to} />
      </div>
      <div className="flex items-end gap-2">
        <Button type="submit" size="md">
          Apply
        </Button>
        <Link
          href={status ? `${basePath}?status=${status}` : basePath}
          className="px-2 pb-3 text-sm text-muted hover:text-ink"
        >
          Reset
        </Link>
      </div>
    </form>
  );
}
