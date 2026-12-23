import { ApiError } from './api-error';
import { PAGE_SIZE, type ListingSearchParams } from './listing-search';
import type { Category, Listing, PaginatedListings, PublicReview, SellerProfile } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1';

interface FetchOptions {
  /** Seconds to cache the response. Omit to always fetch fresh data. */
  revalidate?: number;
  /**
   * Keep retrying for up to about 50 seconds. The free-tier API sleeps when idle and needs about a
   * minute to wake, so pages that stream behind a skeleton wait instead of showing an error.
   */
  patient?: boolean;
}

const WAKE_BUDGET_MS = 50_000;
const QUICK_BUDGET_MS = 6_000;
const RETRY_DELAY_MS = 2_000;
const RETRYABLE_STATUSES = new Set([502, 503, 504]);

/** GET with retries for a sleeping server (network errors, 502, 503 and 504). */
async function fetchWithRetry(url: string, init: RequestInit, budgetMs: number) {
  const deadline = Date.now() + budgetMs;
  let lastResponse: Response | undefined;

  for (;;) {
    try {
      const timeout = Math.max(deadline - Date.now(), 1_000);
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(timeout) });
      if (!RETRYABLE_STATUSES.has(response.status)) return response;
      lastResponse = response;
    } catch {
      // Network error or timeout: try again while there is time left.
    }

    if (deadline - Date.now() < RETRY_DELAY_MS + 500) return lastResponse;
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
  }
}

/** Server-side GET against the public Kova API. */
async function apiGet<T>(path: string, { revalidate, patient }: FetchOptions = {}): Promise<T> {
  const response = await fetchWithRetry(
    `${API_URL}${path}`,
    {
      headers: { Accept: 'application/json' },
      ...(revalidate ? { next: { revalidate } } : { cache: 'no-store' as const }),
    },
    patient ? WAKE_BUDGET_MS : QUICK_BUDGET_MS,
  );
  if (!response) {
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

export async function getFeaturedListings(limit = 8, { patient }: { patient?: boolean } = {}) {
  const data = await apiGet<{ items: Listing[] }>(`/listings/featured?limit=${limit}`, {
    revalidate: 30,
    patient,
  });
  return data.items;
}

export async function getCategories({ patient }: { patient?: boolean } = {}) {
  const data = await apiGet<{ items: Category[] }>('/categories', { revalidate: 60, patient });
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

export async function getTestimonials(limit = 6, { patient }: { patient?: boolean } = {}) {
  const data = await apiGet<{ items: PublicReview[] }>(`/reviews/testimonials?limit=${limit}`, {
    revalidate: 120,
    patient,
  });
  return data.items;
}

export function getSellerProfile(id: string) {
  return apiGet<SellerProfile>(`/sellers/${encodeURIComponent(id)}`, { revalidate: 60 });
}

export async function getSellerListings(id: string, limit = 24) {
  const data = await apiGet<PaginatedListings>(
    `/listings?seller=${encodeURIComponent(id)}&limit=${limit}&sort=newest`,
    { revalidate: 30 },
  );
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
