'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Lock } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Field } from '@/components/auth/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { apiFetch } from '@/lib/api-client';
import { notify } from '@/lib/notify';

const schema = z.object({
  fullName: z.string().trim().min(2, 'Enter the recipient name').max(100),
  phone: z
    .string()
    .trim()
    .min(6, 'Enter a phone number')
    .max(30)
    .regex(/^[\d\s()+-]+$/, 'Use digits, spaces and + - ( ) only'),
  line1: z.string().trim().min(3, 'Enter the street address').max(150),
  line2: z.string().trim().max(150).optional(),
  city: z.string().trim().min(2, 'Enter the city').max(80),
  state: z.string().trim().max(80).optional(),
  postalCode: z.string().trim().min(2, 'Enter the postal code').max(20),
  country: z.string().trim().min(2, 'Enter the country').max(80),
});

type Values = z.infer<typeof schema>;

interface CheckoutFormProps {
  listingId: string;
  defaultName: string;
  defaultPhone?: string | null;
  defaultAddress?: string | null;
}

export function CheckoutForm({
  listingId,
  defaultName,
  defaultPhone,
  defaultAddress,
}: CheckoutFormProps) {
  const [redirecting, setRedirecting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: defaultName,
      phone: defaultPhone ?? '',
      line1: defaultAddress ?? '',
    },
  });

  async function onSubmit(values: Values) {
    try {
      // Only the listing id and address are sent; the server decides the price.
      const { url } = await apiFetch<{ url: string }>('/orders/checkout', {
        method: 'POST',
        body: { listingId, shippingAddress: values },
      });
      setRedirecting(true);
      window.location.assign(url);
    } catch (error) {
      notify.error('Could not start the payment', {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  }

  const busy = isSubmitting || redirecting;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" error={errors.fullName?.message}>
          <Input id="fullName" autoComplete="name" {...register('fullName')} />
        </Field>
        <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 555 000 0000"
            {...register('phone')}
          />
        </Field>
      </div>

      <Field label="Street address" htmlFor="line1" error={errors.line1?.message}>
        <Input id="line1" autoComplete="address-line1" {...register('line1')} />
      </Field>
      <Field
        label="Apartment, suite, etc. (optional)"
        htmlFor="line2"
        error={errors.line2?.message}
      >
        <Input id="line2" autoComplete="address-line2" {...register('line2')} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="City" htmlFor="city" error={errors.city?.message}>
          <Input id="city" autoComplete="address-level2" {...register('city')} />
        </Field>
        <Field label="State or region (optional)" htmlFor="state" error={errors.state?.message}>
          <Input id="state" autoComplete="address-level1" {...register('state')} />
        </Field>
        <Field label="Postal code" htmlFor="postalCode" error={errors.postalCode?.message}>
          <Input id="postalCode" autoComplete="postal-code" {...register('postalCode')} />
        </Field>
        <Field label="Country" htmlFor="country" error={errors.country?.message}>
          <Input id="country" autoComplete="country-name" {...register('country')} />
        </Field>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={busy}>
        {busy ? <Loader2 className="animate-spin" /> : <Lock />}
        {busy ? 'Redirecting to secure payment' : 'Continue to payment'}
      </Button>
      <p className="text-center text-xs text-muted">
        You will pay on Stripe&apos;s secure page. We never see your card details.
      </p>
    </form>
  );
}
