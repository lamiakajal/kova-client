import { ApiError } from './api-error';
import { PAGE_SIZE, type ListingSearchParams } from './listing-search';
import type { Category, Listing, PaginatedListings, PublicReview } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1';

interface FetchOptions {
  /** Seconds to cache the response. Omit to always fetch fresh data. */
  revalidate?: number;
}

/** Server-side GET against the public Kova API. */
async function apiGet<T>(path: string, { revalidate }: FetchOptions = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { Accept: 'application/json' },
      ...(revalidate ? { next: { revalidate } } : { cache: 'no-store' as const }),
    });
  } catch {
    throw new ApiError(503, 'The marketplace is temporarily unavailable.');
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      payload?.error?.message ?? 'Something went wrong. Please try again.',
      payload?.error?.code,
    );
  }

  return payload.data as T;
}

export async function getFeaturedListings(limit = 8) {
  const data = await apiGet<{ items: Listing[] }>(`/listings/featured?limit=${limit}`, {
    revalidate: 30,
  });
  return data.items;
}

export async function getCategories() {
  const data = await apiGet<{ items: Category[] }>('/categories', { revalidate: 60 });
  return data.items;
}

export function getCategory(slug: string) {
  return apiGet<Category>(`/categories/${encodeURIComponent(slug)}`, { revalidate: 60 });
}

export function searchListings(params: ListingSearchParams) {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.category) query.set('category', params.category);
  if (params.location) query.set('location', params.location);
  if (params.minPrice) query.set('minPrice', params.minPrice);
  if (params.maxPrice) query.set('maxPrice', params.maxPrice);
  if (params.condition.length > 0) query.set('condition', params.condition.join(','));
  query.set('sort', params.sort);
  query.set('page', String(params.page));
  query.set('limit', String(PAGE_SIZE));

  return apiGet<PaginatedListings>(`/listings?${query.toString()}`);
}

/** Fetching a listing counts as a page view, so it is never cached. */
export function getListing(id: string) {
  return apiGet<Listing>(`/listings/${encodeURIComponent(id)}`);
}

export async function getTestimonials(limit = 6) {
  const data = await apiGet<{ items: PublicReview[] }>(`/reviews/testimonials?limit=${limit}`, {
    revalidate: 120,
  });
  return data.items;
}

export async function getSellerReviews(sellerId: string, limit = 5) {
  const data = await apiGet<{ items: PublicReview[]; pagination: { total: number } }>(
    `/reviews/seller/${encodeURIComponent(sellerId)}?limit=${limit}`,
    { revalidate: 60 },
  );
  return data;
}

/** Newest public listings, used to build the sitemap. */
export async function getRecentListings() {
  const data = await apiGet<PaginatedListings>('/listings?limit=48&sort=newest', {
    revalidate: 3600,
  });
  return data.items;
}
