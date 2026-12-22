'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Field } from '@/components/auth/field';
import { Button } from '@/components/ui/button';
import { DocumentUploader } from '@/components/ui/document-uploader';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { apiFetch } from '@/lib/api-client';
import { showSuccess } from '@/components/feedback/success-modal';
import { notify } from '@/lib/notify';
import type { UploadResult } from '@/lib/upload';

const schema = z.object({
  businessName: z.string().trim().min(2, 'Enter your business name').max(120),
  businessDescription: z
    .string()
    .trim()
    .min(20, 'Describe what you sell in at least 20 characters')
    .max(1000),
});

type Values = z.infer<typeof schema>;

export function BecomeSellerForm() {
  const router = useRouter();
  const [document, setDocument] = useState<UploadResult | null>(null);
  const [documentError, setDocumentError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  async function onSubmit(values: Values) {
    if (!document) {
      setDocumentError('Upload an identity or business document');
      return;
    }

    setSubmitting(true);
    try {
      await apiFetch('/seller-applications', {
        method: 'POST',
        body: {
          ...values,
          document: { publicId: document.publicId, format: document.format },
        },
      });
      showSuccess({
        title: 'Application submitted',
        message: 'An administrator will review it shortly. You will be notified of the decision.',
      });
      router.refresh();
    } catch (error) {
      notify.error('Could not submit your application', {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Field
        label="Business or shop name"
        htmlFor="businessName"
        error={errors.businessName?.message}
      >
        <Input
          id="businessName"
          placeholder="e.g. North Street Vintage"
          {...register('businessName')}
        />
      </Field>

      <Field
        label="What will you sell?"
        htmlFor="businessDescription"
        error={errors.businessDescription?.message}
      >
        <Textarea
          id="businessDescription"
          placeholder="Tell us about your items, where they come from and how you check their condition"
          {...register('businessDescription')}
        />
      </Field>

      <Field
        label="Verification document"
        htmlFor="document"
        error={documentError}
        hint="Stored privately and visible only to our review team."
      >
        <DocumentUploader
          value={document}
          onChange={(value) => {
            setDocument(value);
            setDocumentError(undefined);
          }}
          disabled={submitting}
        />
      </Field>

      <Button type="submit" size="lg" disabled={submitting}>
        {submitting && <Loader2 className="animate-spin" />}
        Submit application
      </Button>
    </form>
  );
}
