'use client';

import { Loader2, Pencil, Plus, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Field } from '@/components/auth/field';
import { ListingImage } from '@/components/listings/listing-image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/dialog';
import { ImageUploader } from '@/components/ui/image-uploader';
import { Input } from '@/components/ui/input';
import { Table, Td, Th, THead, Tr } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { apiFetch } from '@/lib/api-client';
import { notify } from '@/lib/notify';
import type { AdminCategory } from '@/lib/types';

interface FormState {
  id?: string;
  name: string;
  description: string;
  image: string;
  isActive: boolean;
}

const emptyForm: FormState = { name: '', description: '', image: '', isActive: true };

export function CategoryManager({ categories }: { categories: AdminCategory[] }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<AdminCategory | null>(null);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!form) return;
    if (!form.image) {
      notify.error('Add a category image');
      return;
    }

    setSaving(true);
    try {
      const { id, ...body } = form;
      await apiFetch(id ? `/admin/categories/${id}` : '/admin/categories', {
        method: id ? 'PUT' : 'POST',
        body,
      });
      notify.success(id ? 'Category updated' : 'Category created');
      setForm(null);
      router.refresh();
    } catch (error) {
      notify.error('Could not save the category', {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!deleting) return;
    try {
      await apiFetch(`/admin/categories/${deleting.id}`, { method: 'DELETE' });
      notify.success('Category deleted');
      router.refresh();
    } catch (error) {
      notify.error('Could not delete the category', {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setDeleting(null);
    }
  }

  return (
    <>
      <div className="mb-5 flex justify-end">
        <Button onClick={() => setForm(emptyForm)}>
          <Plus />
          New category
        </Button>
      </div>

      {form && (
        <form
          onSubmit={save}
          className="mb-8 space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2 className="text-base font-semibold text-ink">
            {form.id ? 'Edit category' : 'New category'}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" htmlFor="category-name">
              <Input
                id="category-name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
              />
            </Field>
            <Field label="Status" htmlFor="category-active">
              <label className="flex h-11 items-center gap-3 text-sm text-ink">
                <input
                  id="category-active"
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(event) => setForm({ ...form, isActive: event.target.checked })}
                  className="size-4 accent-[var(--primary)]"
                />
                Active (visible to shoppers)
              </label>
            </Field>
          </div>
          <Field label="Description" htmlFor="category-description">
            <Textarea
              id="category-description"
              rows={2}
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              required
            />
          </Field>
          <Field label="Cover image" htmlFor="category-image" hint="Portrait works best (4:5).">
            <ImageUploader
              purpose="category"
              max={1}
              value={form.image ? [form.image] : []}
              onChange={(urls) => setForm({ ...form, image: urls[0] ?? '' })}
            />
          </Field>
          <div className="flex gap-3">
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="animate-spin" />}
              {form.id ? 'Save changes' : 'Create category'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setForm(null)}
              disabled={saving}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      <Table>
        <THead>
          <Tr>
            <Th>Category</Th>
            <Th>Slug</Th>
            <Th>Listings</Th>
            <Th>Status</Th>
            <Th className="text-right">Actions</Th>
          </Tr>
        </THead>
        <tbody>
          {categories.map((category) => (
            <Tr key={category.id}>
              <Td>
                <div className="flex items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-subtle">
                    <ListingImage src={category.image} alt="" sizes="48px" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium">{category.name}</p>
                    <p className="max-w-64 truncate text-xs text-muted">{category.description}</p>
                  </div>
                </div>
              </Td>
              <Td className="font-mono text-xs text-muted">{category.slug}</Td>
              <Td>{category.listingCount}</Td>
              <Td>
                <Badge tone={category.isActive ? 'success' : 'neutral'}>
                  {category.isActive ? 'Active' : 'Hidden'}
                </Badge>
              </Td>
              <Td>
                <div className="flex justify-end gap-2">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="size-9"
                    aria-label={`Edit ${category.name}`}
                    onClick={() =>
                      setForm({
                        id: category.id,
                        name: category.name,
                        description: category.description,
                        image: category.image,
                        isActive: category.isActive,
                      })
                    }
                  >
                    <Pencil />
                  </Button>
                  <Button
                    size="icon"
                    variant="danger"
                    className="size-9"
                    aria-label={`Delete ${category.name}`}
                    onClick={() => setDeleting(category)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete this category?"
        description={
          deleting && deleting.listingCount > 0
            ? `${deleting.name} still has ${deleting.listingCount} listing(s), so it cannot be deleted. Hide it instead by editing it.`
            : `${deleting?.name} will be removed permanently.`
        }
        confirmLabel="Delete category"
        tone="danger"
        onConfirm={remove}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
