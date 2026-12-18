import type { ListingCondition } from './types';

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const moneyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** Whole dollars read cleanly ($240); prices with cents keep them ($240.50). */
export const formatPrice = (value: number) =>
  Number.isInteger(value) ? priceFormatter.format(value) : moneyFormatter.format(value);

/** Always shows cents. Used for order totals and receipts. */
export const formatMoney = (value: number) => moneyFormatter.format(value);

export const conditionLabels: Record<ListingCondition, string> = {
  new: 'New',
  'like-new': 'Like new',
  used: 'Used',
  refurbished: 'Refurbished',
};

export function formatDate(value: string | null | undefined) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export function formatMonthYear(value: string | null | undefined) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(
    new Date(value),
  );
}

export function formatDateTime(value: string | null | undefined) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}
