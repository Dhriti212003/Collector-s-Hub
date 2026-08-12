import type { Category, Condition, Paginated, Post, Product, SortOption } from '../types';
import { POSTS } from './posts';
import { PRODUCTS } from './products';

const MIN_LATENCY = 450;
const MAX_LATENCY = 950;

function networkDelay(): Promise<void> {
  const ms = MIN_LATENCY + Math.random() * (MAX_LATENCY - MIN_LATENCY);
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class DataLoadError extends Error {
  constructor(message = 'Something went wrong while loading data. Please try again.') {
    super(message);
    this.name = 'DataLoadError';
  }
}

function maybeFail(failureRate: number): void {
  if (Math.random() < failureRate) {
    throw new DataLoadError();
  }
}

export interface ProductQuery {
  query?: string;
  category?: Category | 'all';
  condition?: Condition | 'all';
  sort?: SortOption;
  page?: number;
  pageSize?: number;
}

export interface PostQuery {
  query?: string;
  category?: Category | 'all';
  page?: number;
  pageSize?: number;
}

function matchesSearch(text: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return text.toLowerCase().includes(q);
}

export async function fetchProducts(params: ProductQuery = {}): Promise<Paginated<Product>> {
  await networkDelay();
  maybeFail(0.1);

  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 8;
  const query = params.query ?? '';
  const category = params.category ?? 'all';
  const condition = params.condition ?? 'all';
  const sort = params.sort ?? 'newest';

  let items = PRODUCTS.filter(
    (p) =>
      matchesSearch(`${p.title} ${p.category} ${p.seller.name} ${p.location}`, query) &&
      (category === 'all' || p.category === category) &&
      (condition === 'all' || p.condition === condition),
  );

  switch (sort) {
    case 'price-asc':
      items = [...items].sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      items = [...items].sort((a, b) => b.price - a.price);
      break;
    case 'title-asc':
      items = [...items].sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'newest':
    default:
      items = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
  }

  const start = (page - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);

  return {
    items: pageItems,
    total: items.length,
    page,
    pageSize,
    hasMore: start + pageItems.length < items.length,
  };
}

export async function fetchProduct(id: string): Promise<Product> {
  await networkDelay();
  maybeFail(0.06);

  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) {
    throw new DataLoadError('We could not find that listing. It may have been removed.');
  }
  return product;
}

export async function fetchRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  await networkDelay();
  maybeFail(0.04);

  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );
  if (sameCategory.length > 0) {
    return sameCategory.slice(0, limit);
  }
  return PRODUCTS.filter((p) => p.id !== product.id).slice(0, limit);
}

export async function fetchPosts(params: PostQuery = {}): Promise<Paginated<Post>> {
  await networkDelay();
  maybeFail(0.1);

  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 5;
  const query = params.query ?? '';
  const category = params.category ?? 'all';

  const items = POSTS.filter(
    (post) =>
      matchesSearch(`${post.caption} ${post.category} ${post.user.name}`, query) &&
      (category === 'all' || post.category === category),
  ).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const start = (page - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);

  return {
    items: pageItems,
    total: items.length,
    page,
    pageSize,
    hasMore: start + pageItems.length < items.length,
  };
}

export async function fetchPost(id: string): Promise<Post> {
  await networkDelay();
  maybeFail(0.06);

  const post = POSTS.find((p) => p.id === id);
  if (!post) {
    throw new DataLoadError('We could not find that post. It may have been removed.');
  }
  return post;
}