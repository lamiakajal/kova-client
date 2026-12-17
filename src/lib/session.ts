import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { auth } from './auth';
import { dashboardPathFor, type Role } from './roles';

/** Reads the session from the request cookies once per render. */
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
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

export { dashboardPathFor };
