import type { Metadata } from 'next';
import { CategoryManager } from '@/components/admin/category-manager';
import { PageHeader } from '@/components/dashboard/page-header';
import { serverApiGet } from '@/lib/api-server';
import { requireRole } from '@/lib/session';
import type { AdminCategory } from '@/lib/types';

export const metadata: Metadata = { title: 'Manage categories' };

export default async function AdminCategoriesPage() {
  await requireRole('admin');
  const { items } = await serverApiGet<{ items: AdminCategory[] }>('/admin/categories');

  return (
    <div>
      <PageHeader
        title="Categories"
        description="Organise the marketplace. Categories with listings can be hidden but not deleted."
      />
      <CategoryManager categories={items} />
    </div>
  );
}
