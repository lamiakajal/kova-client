'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Field } from '@/components/auth/field';
import { Button } from '@/components/ui/button';
import { ImageUploader } from '@/components/ui/image-uploader';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { apiFetch } from '@/lib/api-client';
import { conditionOptions } from '@/lib/listing-search';
import { notify } from '@/lib/notify';
import type { Category, ListingCondition } from '@/lib/types';

const schema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters').max(120),
  description: z.string().trim().min(20, 'Description must be at least 20 characters').max(5000),
  categoryId: z.string().min(1, 'Choose a category'),
  condition: z.enum(['new', 'like-new', 'used', 'refurbished']),
  price: z
    .string()
    .trim()
    .min(1, 'Enter a price')
    .refine((value) => /^\d+(\.\d{1,2})?$/.test(value) && Number(value) >= 1, {
      message: 'Enter a price of at least 1, with up to two decimals',
    }),
  location: z.string().trim().min(2, 'Enter a location').max(100),
  images: z.array(z.string()).min(1, 'Add at least one image').max(6),
});

type Values = z.infer<typeof schema>;

interface ListingFormProps {
  categories: Category[];
  listingId?: string;
  initial?: {
    title: string;
    description: string;
    categoryId: string;
    condition: ListingCondition;
    price: number;
    location: string;
    images: string[];
  };
}

export function ListingForm({ categories, listingId, initial }: ListingFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const editing = Boolean(listingId);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: initial
      ? { ...initial, price: String(initial.price) }
      : {
          title: '',
          description: '',
          categoryId: '',
          condition: 'used',
          price: '',
          location: '',
          images: [],
        },
  });

  async function onSubmit(values: Values) {
    setSubmitting(true);
    try {
      await apiFetch(editing ? `/seller/listings/${listingId}` : '/seller/listings', {
        method: editing ? 'PUT' : 'POST',
        body: { ...values, price: Number(values.price) },
      });
      notify.success(editing ? 'Listing updated' : 'Listing submitted', {
        description: 'It will go live once an administrator approves it.',
      });
      router.push('/dashboard/seller/listings');
      router.refresh();
    } catch (error) {
      notify.error(editing ? 'Could not update the listing' : 'Could not create the listing', {
        description: error instanceof Error ? error.message : undefined,
      });
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Field label="Photos" htmlFor="images" error={errors.images?.message}>
        <Controller
          control={control}
          name="images"
          render={({ field }) => (
            <ImageUploader value={field.value} onChange={field.onChange} disabled={submitting} />
          )}
        />
      </Field>

      <Field label="Title" htmlFor="title" error={errors.title?.message}>
        <Input id="title" placeholder="e.g. Mid-century walnut sideboard" {...register('title')} />
      </Field>

      <Field label="Description" htmlFor="description" error={errors.description?.message}>
        <Textarea
          id="description"
          rows={6}
          placeholder="Describe the item, its age, any wear and what is included"
          {...register('description')}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Category" htmlFor="categoryId" error={errors.categoryId?.message}>
          <Select id="categoryId" {...register('categoryId')}>
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Condition" htmlFor="condition" error={errors.condition?.message}>
          <Select id="condition" {...register('condition')}>
            {conditionOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Price (USD)" htmlFor="price" error={errors.price?.message}>
          <Input id="price" inputMode="decimal" placeholder="0.00" {...register('price')} />
        </Field>

        <Field label="Location" htmlFor="location" error={errors.location?.message}>
          <Input id="location" placeholder="City, Country" {...register('location')} />
        </Field>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting && <Loader2 className="animate-spin" />}
          {editing ? 'Save changes' : 'Submit for review'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="lg"
          disabled={submitting}
          onClick={() => router.push('/dashboard/seller/listings')}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
