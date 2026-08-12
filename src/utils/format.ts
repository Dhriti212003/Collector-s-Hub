import type { CollectionId, Product } from '../types';

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

const valueFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function formatPrice(price: number): string {
  return priceFormatter.format(price);
}

export function formatValue(price: number): string {
  return valueFormatter.format(price);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function timeAgo(iso: string): string {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);

  const units: Array<[number, string]> = [
    [31536000, 'year'],
    [2592000, 'month'],
    [604800, 'week'],
    [86400, 'day'],
    [3600, 'hour'],
    [60, 'minute'],
  ];

  for (const [secondsInUnit, label] of units) {
    const count = Math.floor(seconds / secondsInUnit);
    if (count >= 1) {
      return `${count} ${label}${count > 1 ? 's' : ''} ago`;
    }
  }
  return 'just now';
}

const VALUE_FACTORS: Record<CollectionId, number> = {
  owned: 1.07,
  wishlist: 0.93,
  selling: 1.0,
};

/** Deterministic mock estimate of what an item in a collection is worth today. */
export function estimateValue(product: Product, collectionId: CollectionId): number {
  const factor = VALUE_FACTORS[collectionId];
  const hash = product.id
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const wiggle = 0.97 + ((hash % 7) / 100); // +-3% deterministic per product
  return Math.round(product.price * factor * wiggle);
}