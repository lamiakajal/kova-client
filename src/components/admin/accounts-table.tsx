'use client';

import { Ban, ShieldCheck, UserCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Avatar } from '@/components/layout/user-menu';
import { Badge, StatusBadge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/dialog';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { apiFetch } from '@/lib/api-client';
import { formatDate, formatMoney } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { Account } from '@/lib/types';

type Pending = { account: Account; action: 'ban' | 'unban' | 'promote' } | null;

export function AccountsTable({
  accounts,
  mode,
}: {
  accounts: Account[];
  mode: 'users' | 'sellers';
}) {
  const router = useRouter();
  const [pending, setPending] = useState<Pending>(null);

  async function confirm() {
    if (!pending) return;
    const { account, action } = pending;
    try {
      if (action === 'promote') {
        await apiFetch(`/admin/users/${account.id}/promote`, { method: 'POST' });
        notify.success('Promoted to seller', {
          description: `${account.name} can now create listings.`,
        });
      } else {
        await apiFetch(`/admin/users/${account.id}/ban`, {
          method: 'PATCH',
          body: { banned: action === 'ban' },
        });
        notify.success(action === 'ban' ? 'Account banned' : 'Account restored');
      }
      setPending(null);
      router.refresh();
    } catch (error) {
      notify.error('Could not complete the action', {
        description: error instanceof Error ? error.message : undefined,
      });
      setPending(null);
    }
  }

  const copy = {
    ban: {
      title: 'Ban this account?',
      body: (name: string) =>
        `${name} will be signed out of API access and cannot log in. A seller's live listings are hidden until restored.`,
      label: 'Ban account',
    },
    unban: {
      title: 'Restore this account?',
      body: (name: string) =>
        `${name} will be able to log in again, and their listings return to the marketplace.`,
      label: 'Restore account',
    },
    promote: {
      title: 'Make this person a seller?',
      body: (name: string) => `${name} will get seller access immediately, without an application.`,
      label: 'Promote to seller',
    },
  } as const;

  return (
    <>
      <Table className="min-w-[60rem]">
        <THead>
          <Tr>
            <Th>Account</Th>
            <Th>Role</Th>
            {mode === 'sellers' ? (
              <>
                <Th>Status</Th>
                <Th>Listings</Th>
                <Th>Sales</Th>
                <Th>Revenue</Th>
              </>
            ) : (
              <Th>Orders</Th>
            )}
            <Th>Joined</Th>
            <Th className="text-right">Actions</Th>
          </Tr>
        </THead>
        <tbody>
          {accounts.map((account) => (
            <Tr key={account.id}>
              <Td>
                <div className="flex items-center gap-3">
                  <Avatar
                    user={{ name: account.name, email: account.email, image: account.image }}
                  />
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 font-medium">
                      <span className="max-w-44 truncate">{account.name}</span>
                      {account.isBanned && <Badge tone="danger">Banned</Badge>}
                    </p>
                    <p className="max-w-52 truncate text-xs text-muted">{account.email}</p>
                  </div>
                </div>
              </Td>
              <Td>
                <Badge className="capitalize">{account.role}</Badge>
              </Td>
              {mode === 'sellers' ? (
                <>
                  <Td>{account.sellerStatus && <StatusBadge status={account.sellerStatus} />}</Td>
                  <Td>{account.listings}</Td>
                  <Td>{account.sales}</Td>
                  <Td className="font-medium whitespace-nowrap">{formatMoney(account.revenue)}</Td>
                </>
              ) : (
                <Td>{account.purchases}</Td>
              )}
              <Td className="whitespace-nowrap text-muted">{formatDate(account.createdAt)}</Td>
              <Td>
                <div className="flex items-center justify-end gap-2">
                  {(account.role === 'user' ||
                    (account.role === 'seller' && account.sellerStatus !== 'approved')) &&
                    !account.isBanned && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setPending({ account, action: 'promote' })}
                      >
                        <UserCheck />
                        Make seller
                      </Button>
                    )}
                  {account.isBanned ? (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setPending({ account, action: 'unban' })}
                    >
                      <ShieldCheck />
                      Restore
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => setPending({ account, action: 'ban' })}
                    >
                      <Ban />
                      Ban
                    </Button>
                  )}
                  <Link
                    href={`/dashboard/admin/users/${account.id}`}
                    className={buttonVariants({ variant: 'secondary', size: 'sm' })}
                  >
                    View
                  </Link>
                </div>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>

      <ConfirmDialog
        open={Boolean(pending)}
        title={pending ? copy[pending.action].title : ''}
        description={pending ? copy[pending.action].body(pending.account.name) : ''}
        confirmLabel={pending ? copy[pending.action].label : ''}
        tone={pending?.action === 'ban' ? 'danger' : 'primary'}
        onConfirm={confirm}
        onClose={() => setPending(null)}
      />
    </>
  );
}
