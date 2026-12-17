import type { ListingCondition } from './types';

export const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most popular' },
] as const;

export type ListingSort = (typeof sortOptions)[number]['value'];

export const conditionOptions: { value: ListingCondition; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'like-new', label: 'Like new' },
  { value: 'used', label: 'Used' },
  { value: 'refurbished', label: 'Refurbished' },
];

export const PAGE_SIZE = 12;

export interface ListingSearchParams {
  search?: string;
  category?: string;
  location?: string;
  minPrice?: string;
  maxPrice?: string;
  condition: ListingCondition[];
  sort: ListingSort;
  page: number;
}

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);
const clean = (value: string | undefined) => (value && value.trim() ? value.trim() : undefined);
const validConditions = new Set<string>(conditionOptions.map((option) => option.value));
const validSorts = new Set<string>(sortOptions.map((option) => option.value));

/** Normalises raw URL search params into a safe, typed object. */
export function parseSearchParams(raw: RawParams): ListingSearchParams {
  const sort = first(raw.sort);
  const page = Number.parseInt(first(raw.page) ?? '1', 10);

  return {
    search: clean(first(raw.search)),
    category: clean(first(raw.category)),
    location: clean(first(raw.location)),
    minPrice: clean(first(raw.minPrice)),
    maxPrice: clean(first(raw.maxPrice)),
    condition: (first(raw.condition) ?? '')
      .split(',')
      .filter((value): value is ListingCondition => validConditions.has(value)),
    sort: sort && validSorts.has(sort) ? (sort as ListingSort) : 'newest',
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Builds a query string, leaving out defaults so URLs stay clean. */
export function toQueryString(
  params: ListingSearchParams,
  overrides: Partial<ListingSearchParams> = {},
) {
  const merged = { ...params, ...overrides };
  const query = new URLSearchParams();

  if (merged.search) query.set('search', merged.search);
  if (merged.category) query.set('category', merged.category);
  if (merged.location) query.set('location', merged.location);
  if (merged.minPrice) query.set('minPrice', merged.minPrice);
  if (merged.maxPrice) query.set('maxPrice', merged.maxPrice);
  if (merged.condition.length > 0) query.set('condition', merged.condition.join(','));
  if (merged.sort !== 'newest') query.set('sort', merged.sort);
  if (merged.page > 1) query.set('page', String(merged.page));

  return query.toString();
}

export function buildHref(
  basePath: string,
  params: ListingSearchParams,
  overrides: Partial<ListingSearchParams> = {},
) {
  const query = toQueryString(params, overrides);
  return query ? `${basePath}?${query}` : basePath;
}

export function hasActiveFilters(params: ListingSearchParams) {
  return Boolean(
    params.search ||
    params.category ||
    params.location ||
    params.minPrice ||
    params.maxPrice ||
    params.condition.length > 0,
  );
}
