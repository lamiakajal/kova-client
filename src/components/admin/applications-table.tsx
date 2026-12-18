'use client';

import { Check, ExternalLink, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Avatar } from '@/components/layout/user-menu';
import { Badge, StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/dialog';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { apiFetch } from '@/lib/api-client';
import { formatDate } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { AdminApplication } from '@/lib/types';

type Pending = { application: AdminApplication; decision: 'approve' | 'reject' } | null;

export function ApplicationsTable({ applications }: { applications: AdminApplication[] }) {
  const router = useRouter();
  const [pending, setPending] = useState<Pending>(null);

  async function decide(note?: string) {
    if (!pending) return;
    const { application, decision } = pending;
    try {
      await apiFetch(`/admin/seller-applications/${application.id}`, {
        method: 'PATCH',
        body: { decision, note },
      });
      notify.success(decision === 'approve' ? 'Seller approved' : 'Application rejected', {
        description: `${application.applicant.name} has been notified.`,
      });
      setPending(null);
      router.refresh();
    } catch (error) {
      notify.error('Could not save the decision', {
        description: error instanceof Error ? error.message : undefined,
      });
      setPending(null);
    }
  }

  return (
    <>
      <Table className="min-w-[56rem]">
        <THead>
          <Tr>
            <Th>Applicant</Th>
            <Th>Business</Th>
            <Th>Type</Th>
            <Th>Document</Th>
            <Th>Submitted</Th>
            <Th>Status</Th>
            <Th className="text-right">Actions</Th>
          </Tr>
        </THead>
        <tbody>
          {applications.map((application) => (
            <Tr key={application.id}>
              <Td>
                <div className="flex items-center gap-3">
                  <Avatar
                    user={{
                      name: application.applicant.name ?? '',
                      email: '',
                      image: application.applicant.image,
                    }}
                  />
                  <div className="min-w-0">
                    <p className="max-w-44 truncate font-medium">{application.applicant.name}</p>
                    <p className="max-w-44 truncate text-xs text-muted">
                      {application.applicant.email}
                    </p>
                  </div>
                </div>
              </Td>
              <Td>
                <p className="max-w-52 truncate font-medium">
                  {application.businessName || 'Not provided'}
                </p>
                <p className="max-w-52 truncate text-xs text-muted">
                  {application.businessDescription}
                </p>
              </Td>
              <Td>
                <Badge>{application.source === 'registration' ? 'Sign-up' : 'Upgrade'}</Badge>
              </Td>
              <Td>
                {application.documentUrl ? (
                  <a
                    href={application.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-verified underline underline-offset-4"
                  >
                    View
                    <ExternalLink className="size-3.5" />
                  </a>
                ) : (
                  <span className="text-muted">None</span>
                )}
              </Td>
              <Td className="whitespace-nowrap text-muted">{formatDate(application.createdAt)}</Td>
              <Td>
                <StatusBadge status={application.status} />
              </Td>
              <Td>
                {application.status === 'pending' ? (
                  <div className="flex justify-end gap-2">
                    <Button
                      size="sm"
                      onClick={() => setPending({ application, decision: 'approve' })}
                    >
                      <Check />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => setPending({ application, decision: 'reject' })}
                    >
                      <X />
                      Reject
                    </Button>
                  </div>
                ) : (
                  <p className="text-right text-xs text-muted">
                    {application.reviewedAt && `Reviewed ${formatDate(application.reviewedAt)}`}
                  </p>
                )}
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>

      <ConfirmDialog
        open={Boolean(pending)}
        title={
          pending?.decision === 'approve' ? 'Approve this seller?' : 'Reject this application?'
        }
        description={
          pending?.decision === 'approve'
            ? `${pending.application.applicant.name} will be able to create listings straight away.`
            : `${pending?.application.applicant.name} will be notified and can apply again later.`
        }
        confirmLabel={pending?.decision === 'approve' ? 'Approve seller' : 'Reject application'}
        tone={pending?.decision === 'approve' ? 'primary' : 'danger'}
        withNote={
          pending?.decision === 'reject'
            ? {
                label: 'Reason (shown to the applicant)',
                placeholder: 'e.g. The document was unreadable',
                required: true,
              }
            : undefined
        }
        onConfirm={decide}
        onClose={() => setPending(null)}
      />
    </>
  );
}
