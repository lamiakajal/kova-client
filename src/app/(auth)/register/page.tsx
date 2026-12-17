import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AuthShell } from '@/components/auth/auth-shell';
import { RegisterForm } from '@/components/auth/register-form';
import { dashboardPathFor } from '@/lib/roles';
import { getSession } from '@/lib/session';

export const metadata: Metadata = { title: 'Create account' };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const [session, { type }] = await Promise.all([getSession(), searchParams]);
  if (session) redirect(dashboardPathFor(session.user.role));

  return (
    <AuthShell
      title="Create your account"
      description="Buy pre-owned goods or apply to sell on Kova."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-ink underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm defaultAccountType={type === 'sell' ? 'sell' : 'buy'} />
    </AuthShell>
  );
}
