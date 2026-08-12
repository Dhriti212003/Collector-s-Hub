import type { ReactNode } from 'react';
import type { Product } from '../../types';
import { ProductCardSkeleton } from '../common/Skeleton';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  skeletonCount?: number;
  onAddToCollection: (product: Product) => void;
  children?: ReactNode;
}

export function ProductGrid({ products, loading, skeletonCount = 8, onAddToCollection, children }: ProductGridProps) {
  if (loading && products.length === 0) {
    return (
      <div className="product-grid" aria-busy="true">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
        {children}
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCollection={onAddToCollection} />
      ))}
      {children}
    </div>
  );
}