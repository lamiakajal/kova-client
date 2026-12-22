'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Loader2, ShoppingBag, Store } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authClient } from '@/lib/auth-client';
import { showSuccess } from '@/components/feedback/success-modal';
import { notify } from '@/lib/notify';
import { dashboardPathFor } from '@/lib/roles';
import { IMAGE_TYPES, uploadFile, validateFile } from '@/lib/upload';
import { cn } from '@/lib/utils';
import { passwordRules, registerSchema, type RegisterValues } from '@/lib/validators/auth';
import { Field } from './field';
import { PasswordInput } from './password-input';

const accountTypes = [
  {
    value: 'buy',
    title: 'I want to Buy',
    description: 'Browse listings and purchase with confidence.',
    icon: ShoppingBag,
  },
  {
    value: 'sell',
    title: 'I want to Sell',
    description: 'Apply as a verified seller and list your items.',
    icon: Store,
  },
] as const;

export function RegisterForm({
  defaultAccountType = 'buy',
}: {
  defaultAccountType?: 'buy' | 'sell';
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { accountType: defaultAccountType },
  });

  const accountType = useWatch({ control, name: 'accountType' });
  const password = useWatch({ control, name: 'password' }) ?? '';

  async function onSubmit(values: RegisterValues) {
    setSubmitting(true);
    const isSeller = values.accountType === 'sell';

    const { data, error } = await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      accountType: values.accountType,
      businessName: isSeller ? values.businessName : undefined,
      businessDescription: isSeller ? values.businessDescription : undefined,
    });
    if (error || !data) {
      setSubmitting(false);
      notify.error('Unable to create your account', {
        description: error?.message ?? 'Please review your details and try again.',
      });
      return;
    }

    // Uploads need a signed-in user, so the photo is saved right after sign up.
    if (photo) {
      try {
        const { url } = await uploadFile(photo, 'avatar');
        const update = await authClient.updateUser({ image: url });
        if (update.error) throw new Error(update.error.message);
      } catch {
        notify.error('Your photo was not saved', {
          description: 'You can add it from your profile settings.',
        });
      }
    }
    setSubmitting(false);

    if (isSeller) {
      showSuccess({
        title: 'Seller application submitted',
        message: 'Your account is created. An administrator will review your application soon.',
      });
    } else {
      notify.success('Account created', { description: 'Welcome to Kova.' });
    }
    router.replace(dashboardPathFor(isSeller ? 'seller' : 'user'));
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-ink">How will you use Kova?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {accountTypes.map(({ value, title, description, icon: Icon }) => {
            const selected = accountType === value;
            return (
              <label
                key={value}
                className={cn(
                  'relative flex cursor-pointer flex-col gap-2 rounded-xl border p-4 transition-colors',
                  selected ? 'border-ink bg-subtle' : 'border-line hover:bg-subtle',
                )}
              >
                <input
                  type="radio"
                  value={value}
                  checked={selected}
                  onChange={() => setValue('accountType', value, { shouldValidate: true })}
                  className="sr-only"
                />
                <span className="flex items-center justify-between">
                  <Icon className="size-5 text-ink" />
                  {selected && (
                    <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-primary-fg">
                      <Check className="size-3" />
                    </span>
                  )}
                </span>
                <span className="text-sm font-semibold text-ink">{title}</span>
                <span className="text-xs text-muted">{description}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <Field label="Full name" htmlFor="name" error={errors.name?.message}>
        <Input
          id="name"
          autoComplete="name"
          placeholder="Your full name"
          aria-invalid={!!errors.name}
          {...register('name')}
        />
      </Field>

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

      <Field label="Profile photo" htmlFor="photo" hint="JPG, PNG or WebP, up to 5 MB.">
        <Input
          id="photo"
          type="file"
          accept={IMAGE_TYPES.join(',')}
          className="py-2"
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            const problem = file ? validateFile(file, IMAGE_TYPES) : null;
            if (problem) {
              notify.error(problem);
              event.target.value = '';
            }
            setPhoto(problem ? null : file);
          }}
        />
      </Field>

      {accountType === 'sell' && (
        <div className="space-y-5 rounded-xl border border-line bg-canvas p-4">
          <Field
            label="Shop or business name"
            htmlFor="businessName"
            error={errors.businessName?.message}
          >
            <Input
              id="businessName"
              placeholder="e.g. North Street Vintage"
              aria-invalid={!!errors.businessName}
              {...register('businessName')}
            />
          </Field>
          <Field
            label="What do you sell?"
            htmlFor="businessDescription"
            error={errors.businessDescription?.message}
            hint="An admin reviews this before you can create listings."
          >
            <textarea
              id="businessDescription"
              rows={3}
              placeholder="Tell buyers about your items and condition standards"
              aria-invalid={!!errors.businessDescription}
              className="w-full rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-ink transition-colors placeholder:text-muted focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-focus/30 focus-visible:outline-none"
              {...register('businessDescription')}
            />
          </Field>
        </div>
      )}

      <Field label="Password" htmlFor="password" error={errors.password?.message}>
        <PasswordInput
          id="password"
          autoComplete="new-password"
          placeholder="Create a password"
          aria-invalid={!!errors.password}
          {...register('password')}
        />
        <ul className="grid gap-1 pt-1 sm:grid-cols-3">
          {passwordRules.map((rule) => {
            const met = rule.test(password);
            return (
              <li
                key={rule.id}
                className={cn(
                  'flex items-center gap-1.5 text-xs',
                  met ? 'text-success' : 'text-muted',
                )}
              >
                <Check className={cn('size-3.5', !met && 'opacity-30')} />
                {rule.label}
              </li>
            );
          })}
        </ul>
      </Field>

      <Field
        label="Confirm password"
        htmlFor="confirmPassword"
        error={errors.confirmPassword?.message}
      >
        <PasswordInput
          id="confirmPassword"
          autoComplete="new-password"
          placeholder="Repeat your password"
          aria-invalid={!!errors.confirmPassword}
          {...register('confirmPassword')}
        />
      </Field>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting && <Loader2 className="animate-spin" />}
        {submitting ? 'Creating account' : 'Create account'}
      </Button>
    </form>
  );
}
