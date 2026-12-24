'use client';

import { Mail, MailOpen } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { apiFetch } from '@/lib/api-client';
import { formatDateTime } from '@/lib/format';
import { notify } from '@/lib/notify';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read';
  createdAt: string;
}

export function MessagesList({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter();

  async function setStatus(message: ContactMessage, status: 'new' | 'read') {
    try {
      await apiFetch(`/admin/messages/${message.id}`, { method: 'PATCH', body: { status } });
      router.refresh();
    } catch (error) {
      notify.error('Could not update the message', {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  }

  return (
    <ul className="space-y-4">
      {messages.map((message) => (
        <li key={message.id}>
          <Card>
            <CardContent className="pt-5 sm:pt-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-medium text-ink">
                    {message.subject}
                    {message.status === 'new' && <Badge tone="verified">New</Badge>}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {message.name} &middot;{' '}
                    <a
                      href={`mailto:${message.email}`}
                      className="underline underline-offset-4 hover:text-ink"
                    >
                      {message.email}
                    </a>{' '}
                    &middot; {formatDateTime(message.createdAt)}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => void setStatus(message, message.status === 'new' ? 'read' : 'new')}
                >
                  {message.status === 'new' ? <MailOpen /> : <Mail />}
                  {message.status === 'new' ? 'Mark as read' : 'Mark as unread'}
                </Button>
              </div>
              <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-ink">
                {message.message}
              </p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
