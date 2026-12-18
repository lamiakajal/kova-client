import { notFound, redirect } from 'next/navigation';
import { ApiError } from '@/lib/api-error';
import { serverApiGet } from '@/lib/api-server';
import { requireSession } from '@/lib/session';
import type { Order } from '@/lib/types';

/** Notification links point here; it forwards each person to the right order page for their role. */
export default async function OrderRedirectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await requireSession();

  if (session.user.role === 'admin') redirect(`/dashboard/admin/orders/${id}`);

  const order = await serverApiGet<Order>(`/orders/${encodeURIComponent(id)}`).catch((error) => {
    if (error instanceof ApiError && [400, 404].includes(error.status)) notFound();
    throw error;
  });

  const isBuyer = order.buyer?.id === session.user.id;
  if (session.user.role === 'seller') {
    redirect(isBuyer ? `/dashboard/seller/purchases/${id}` : `/dashboard/seller/sales/${id}`);
  }
  redirect(`/dashboard/user/orders/${id}`);
}
