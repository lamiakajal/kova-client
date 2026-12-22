'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Field } from '@/components/auth/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { apiFetch } from '@/lib/api-client';
import { showSuccess } from '@/components/feedback/success-modal';
import { notify } from '@/lib/notify';

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80),
  email: z.email('Enter a valid email address'),
  subject: z.string().trim().min(3, 'Enter a subject').max(120),
  message: z.string().trim().min(10, 'Please write at least 10 characters').max(2000),
  website: z.string().optional(),
});

type Values = z.infer<typeof schema>;

export function ContactForm({
  defaultName,
  defaultEmail,
}: {
  defaultName?: string;
  defaultEmail?: string;
}) {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: defaultName ?? '', email: defaultEmail ?? '' },
  });

  async function onSubmit(values: Values) {
    try {
      await apiFetch('/contact', { method: 'POST', auth: false, body: values });
      setSent(true);
      reset();
      showSuccess({
        title: 'Message sent',
        message: 'Thanks for reaching out. We will get back to you by email soon.',
      });
    } catch (error) {
      notify.error('Could not send your message', {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="size-6" />
        </span>
        <h3 className="mt-5 font-serif text-3xl tracking-tight text-ink">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Thank you for getting in touch. We usually reply within two business days.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="contact-name" error={errors.name?.message}>
          <Input id="contact-name" autoComplete="name" {...register('name')} />
        </Field>
        <Field label="Email" htmlFor="contact-email" error={errors.email?.message}>
          <Input id="contact-email" type="email" autoComplete="email" {...register('email')} />
        </Field>
      </div>
      <Field label="Subject" htmlFor="contact-subject" error={errors.subject?.message}>
        <Input id="contact-subject" {...register('subject')} />
      </Field>
      <Field label="Message" htmlFor="contact-message" error={errors.message?.message}>
        <Textarea id="contact-message" rows={6} {...register('message')} />
      </Field>

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
        Send message
      </Button>
    </form>
  );
}
