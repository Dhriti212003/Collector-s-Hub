export type Category =
  | 'Toys'
  | 'Coins'
  | 'Comics'
  | 'Cards'
  | 'Vinyl'
  | 'Art'
  | 'Games'
  | 'Memorabilia'
  | 'Books';

export const CATEGORIES: Category[] = [
  'Toys',
  'Coins',
  'Comics',
  'Cards',
  'Vinyl',
  'Art',
  'Games',
  'Memorabilia',
  'Books',
];

/** Categories that currently appear in the marketplace (no book listings for sale). */
export const MARKETPLACE_CATEGORIES: Category[] = CATEGORIES.filter((c) => c !== 'Books');

export type Condition = 'Mint' | 'Near Mint' | 'Excellent' | 'Good' | 'Fair';

export const CONDITIONS: Condition[] = ['Mint', 'Near Mint', 'Excellent', 'Good', 'Fair'];

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  rating: number;
}

export interface Product {
  id: string;
  title: string;
  category: Category;
  condition: Condition;
  price: number;
  seller: Seller;
  location: string;
  image: string;
  description: string;
  createdAt: string;
  year?: number;
  tags?: string[];
}

export interface Comment {
  id: string;
  user: { id: string; name: string; avatar: string };
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  user: { id: string; name: string; avatar: string };
  image: string;
  caption: string;
  category: Category;
  likes: number;
  comments: Comment[];
  createdAt: string;
}

export type CollectionId = 'owned' | 'wishlist' | 'selling';

export interface CollectionItem {
  productId: string;
  addedAt: string;
}

export type Collections = Record<CollectionId, CollectionItem[]>;

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'title-asc';

export type CollectionSortOption = 'date-desc' | 'date-asc' | 'value-desc' | 'value-asc' | 'title-asc';

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}