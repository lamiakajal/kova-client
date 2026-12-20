import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { getCategories, getRecentListings } from '@/lib/data';

const staticRoutes = [
  '',
  '/listings',
  '/categories',
  '/about',
  '/contact',
  '/become-seller',
  '/terms',
  '/privacy',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, listings] = await Promise.all([
    getCategories().catch(() => []),
    getRecentListings().catch(() => []),
  ]);

  const now = new Date();
  const url = (path: string) => `${siteConfig.url}${path}`;

  return [
    ...staticRoutes.map((path) => ({
      url: url(path),
      lastModified: now,
      priority: path === '' ? 1 : 0.7,
    })),
    ...categories.map((category) => ({
      url: url(`/categories/${category.slug}`),
      lastModified: now,
      priority: 0.6,
    })),
    ...listings.map((listing) => ({
      url: url(`/listings/${listing.id}`),
      lastModified: new Date(listing.createdAt),
      priority: 0.5,
    })),
  ];
}
