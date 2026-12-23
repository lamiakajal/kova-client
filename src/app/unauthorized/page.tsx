import { ShieldAlert } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { dashboardPathFor } from '@/lib/roles';
import { getSession } from '@/lib/session';

export const metadata: Metadata = { title: 'Access denied' };

export default async function UnauthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const [session, { reason }] = await Promise.all([getSession(), searchParams]);
  const banned = reason === 'banned';

  return (
    <section className="flex min-h-[70vh] items-center py-20 sm:py-28">
      <Container className="max-w-xl text-center">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-danger-soft text-danger">
          <ShieldAlert className="size-6" />
        </span>
        <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          {banned ? 'Account suspended' : 'Access denied'}
        </h1>
        <p className="mt-4 text-muted">
          {banned
            ? 'This account has been suspended. Contact support if you believe this is a mistake.'
            : 'You do not have permission to view this page. If you think this is wrong, sign in with a different account.'}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ size: 'lg' })}>
            Back to homepage
          </Link>
          {session && !banned ? (
            <Link
              href={dashboardPathFor(session.user.role)}
              className={buttonVariants({ variant: 'secondary', size: 'lg' })}
            >
              Go to my dashboard
            </Link>
          ) : (
            <Link href="/login" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
              Sign in
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
