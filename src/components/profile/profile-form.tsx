'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Camera, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Field } from '@/components/auth/field';
import { Avatar } from '@/components/layout/user-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { authClient } from '@/lib/auth-client';
import { notify } from '@/lib/notify';
import { IMAGE_TYPES, uploadFile, validateFile } from '@/lib/upload';

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your full name').max(80),
  phone: z.string().trim().max(30).optional(),
  address: z.string().trim().max(200).optional(),
  businessName: z.string().trim().max(120).optional(),
  businessDescription: z.string().trim().max(1000).optional(),
});

type Values = z.infer<typeof schema>;

interface ProfileFormProps {
  user: {
    name: string;
    email: string;
    image?: string | null;
    phone?: string | null;
    address?: string | null;
    businessName?: string | null;
    businessDescription?: string | null;
  };
  /** Sellers also edit their shop details. */
  showBusiness?: boolean;
}

export function ProfileForm({ user, showBusiness }: ProfileFormProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState(user.image ?? null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user.name,
      phone: user.phone ?? '',
      address: user.address ?? '',
      businessName: user.businessName ?? '',
      businessDescription: user.businessDescription ?? '',
    },
  });

  async function handleAvatar(file: File | undefined) {
    if (!file) return;
    const problem = validateFile(file, IMAGE_TYPES);
    if (problem) {
      notify.error(problem);
      return;
    }
    setUploading(true);
    try {
      const result = await uploadFile(file, 'avatar');
      setImage(result.url);
    } catch (error) {
      notify.error('Could not upload the photo', {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  async function onSubmit(values: Values) {
    setSaving(true);
    const { error } = await authClient.updateUser({
      name: values.name,
      image: image ?? undefined,
      phone: values.phone ?? '',
      address: values.address ?? '',
      ...(showBusiness && {
        businessName: values.businessName ?? '',
        businessDescription: values.businessDescription ?? '',
      }),
    });
    setSaving(false);

    if (error) {
      notify.error('Could not save your profile', { description: error.message });
      return;
    }

    notify.success('Profile updated');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="flex items-center gap-5">
        <Avatar user={{ name: user.name, email: user.email, image }} className="size-20 text-xl" />
        <div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? <Loader2 className="animate-spin" /> : <Camera />}
            Change photo
          </Button>
          <p className="mt-2 text-xs text-muted">JPG, PNG or WebP, up to 5 MB.</p>
          <input
            ref={inputRef}
            type="file"
            accept={IMAGE_TYPES.join(',')}
            className="sr-only"
            tabIndex={-1}
            onChange={(event) => void handleAvatar(event.target.files?.[0])}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" autoComplete="name" {...register('name')} />
        </Field>
        <Field label="Email" htmlFor="email" hint="Your email cannot be changed.">
          <Input id="email" value={user.email} readOnly disabled />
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
        <Field label="Address" htmlFor="address" error={errors.address?.message}>
          <Input id="address" autoComplete="street-address" {...register('address')} />
        </Field>
      </div>

      {showBusiness && (
        <div className="space-y-6 rounded-2xl border border-line p-5">
          <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">Shop details</h2>
          <Field label="Business name" htmlFor="businessName" error={errors.businessName?.message}>
            <Input id="businessName" {...register('businessName')} />
          </Field>
          <Field
            label="Business description"
            htmlFor="businessDescription"
            error={errors.businessDescription?.message}
          >
            <Textarea id="businessDescription" rows={4} {...register('businessDescription')} />
          </Field>
        </div>
      )}

      <Button type="submit" size="lg" disabled={saving || uploading}>
        {saving && <Loader2 className="animate-spin" />}
        Save changes
      </Button>
    </form>
  );
}
