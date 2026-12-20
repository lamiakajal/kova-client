import { Inbox } from 'lucide-react';
import type { Metadata } from 'next';
import { MessagesList, type ContactMessage } from '@/components/admin/messages-list';
import { ListPagination } from '@/components/dashboard/list-pagination';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatusTabs } from '@/components/dashboard/status-tabs';
import { EmptyState } from '@/components/ui/empty-state';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';

export const metadata: Metadata = { title: 'Messages' };

interface MessagesResponse {
  items: ContactMessage[];
  pagination: { page: number; totalPages: number };
  unread: number;
}

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireRole('admin');
  const { status, page } = await searchParams;
  const current = status === 'new' || status === 'read' ? status : undefined;
  const pageNumber = Math.max(Number.parseInt(page ?? '1', 10) || 1, 1);

  const query = new URLSearchParams({ page: String(pageNumber) });
  if (current) query.set('status', current);
  const data = await serverApiGet<MessagesResponse>(`/admin/messages?${query}`);

  return (
    <div>
      <PageHeader title="Messages" description="Messages sent through the contact form." />

      <StatusTabs
        basePath="/dashboard/admin/messages"
        current={current}
        tabs={[
          { value: '', label: 'All' },
          { value: 'new', label: 'New', count: data.unread },
          { value: 'read', label: 'Read' },
        ]}
      />

      {data.items.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No messages"
          description="Messages from the contact form will appear here."
        />
      ) : (
        <>
          <MessagesList messages={data.items} />
          <ListPagination
            basePath="/dashboard/admin/messages"
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            query={{ status: current }}
          />
        </>
      )}
    </div>
  );
}
