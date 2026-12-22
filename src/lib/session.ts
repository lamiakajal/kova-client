import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { auth } from './auth';
import { withDbRetry } from './mongodb';
import { dashboardPathFor, type Role } from './roles';

/** Reads the session from the request cookies once per render. */
export const getSession = cache(async () => {
  const requestHeaders = await headers();
  return withDbRetry(() => auth.api.getSession({ headers: requestHeaders }));
});

export async function requireSession() {
  const session = await getSession();
  if (!session) redirect('/login');
  if (session.user.isBanned) redirect('/unauthorized?reason=banned');
  return session;
}

/** Server-side role gate for protected pages. */
export async function requireRole(...allowed: Role[]) {
  const session = await requireSession();
  if (!allowed.includes(session.user.role as Role)) {
    redirect('/unauthorized');
  }
  return session;
}

/** Seller-only pages: the account must be a seller whose application has been approved. */
export async function requireApprovedSeller() {
  const session = await requireRole('seller');
  if (session.user.sellerStatus !== 'approved') redirect('/dashboard/seller');
  return session;
}

export { dashboardPathFor };
