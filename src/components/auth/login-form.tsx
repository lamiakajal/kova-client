'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authClient } from '@/lib/auth-client';
import { notify } from '@/lib/notify';
import { dashboardPathFor } from '@/lib/roles';
import { loginSchema, type LoginValues } from '@/lib/validators/auth';
import { Field } from './field';
import { GoogleButton } from './google-button';
import { PasswordInput } from './password-input';

/** Only allow same-site relative redirects after login. */
function safeCallback(url: string | undefined) {
  return url && url.startsWith('/') && !url.startsWith('//') ? url : undefined;
}

export function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginValues) {
    setSubmitting(true);
    const { data, error } = await authClient.signIn.email(values);
    setSubmitting(false);

    if (error || !data) {
      notify.error('Unable to sign in', {
        description: error?.message ?? 'Check your email and password and try again.',
      });
      return;
    }

    notify.success('Welcome back', { description: `Signed in as ${data.user.email}` });
    const role = (data.user as { role?: string }).role;
    router.replace(safeCallback(callbackUrl) ?? dashboardPathFor(role));
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <GoogleButton callbackURL={safeCallback(callbackUrl) ?? '/dashboard'} />
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            {...register('email')}
          />
        </Field>

        <Field label="Password" htmlFor="password" error={errors.password?.message}>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Your password"
            aria-invalid={!!errors.password}
            {...register('password')}
          />
        </Field>

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting && <Loader2 className="animate-spin" />}
          {submitting ? 'Signing in' : 'Sign in'}
        </Button>
      </form>
    </div>
  );
}
