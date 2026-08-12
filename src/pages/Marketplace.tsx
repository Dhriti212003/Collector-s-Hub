import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchProducts } from '../data/api';
import type { Paginated, Product } from '../types';
import { DEFAULT_MARKETPLACE_FILTERS, marketplaceSignature, useFilters } from '../context/FiltersContext';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { Button } from '../components/common/Button';
import { LoaderIcon, SparkleIcon, TagIcon } from '../components/common/Icons';
import { SearchBar } from '../components/common/SearchBar';
import { FilterBar } from '../components/marketplace/FilterBar';
import { ProductGrid } from '../components/marketplace/ProductGrid';
import { ProductModal } from '../components/marketplace/ProductModal';

const PAGE_SIZE = 8;

export default function Marketplace() {
  const { marketplace, setMarketplace } = useFilters();
  const signature = marketplaceSignature(marketplace);

  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const previousSignature = useRef(signature);
  const requestId = useRef(0);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  if (previousSignature.current !== signature) {
    previousSignature.current = signature;
    setPage(1);
  }

  useEffect(() => {
    const id = ++requestId.current;
    setLoadingInitial(page === 1);
    setLoadingMore(page > 1);

    fetchProducts({
      query: marketplace.query,
      category: marketplace.category,
      condition: marketplace.condition,
      sort: marketplace.sort,
      page,
      pageSize: PAGE_SIZE,
    })
      .then((result: Paginated<Product>) => {
        if (requestId.current !== id) return;
        setProducts((prev) => (page === 1 ? result.items : [...prev, ...result.items]));
        setTotal(result.total);
        setHasMore(result.hasMore);
        setError(null);
      })
      .catch((err: unknown) => {
        if (requestId.current !== id) return;
        setError(err instanceof Error ? err.message : 'Something went wrong while loading listings.');
      })
      .finally(() => {
        if (requestId.current !== id) return;
        setLoadingInitial(false);
        setLoadingMore(false);
      });
  }, [signature, page, retryNonce]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleLoadMore = useCallback(() => {
    if (!loadingMore && !loadingInitial && hasMore && !error) {
      setPage((p) => p + 1);
    }
  }, [loadingMore, loadingInitial, hasMore, error]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) handleLoadMore();
      },
      { rootMargin: '400px' },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleLoadMore, page, signature]);

  const hasActiveFilters =
    marketplace.query.trim() !== '' ||
    marketplace.category !== 'all' ||
    marketplace.condition !== 'all';

  const resetFilters = () => setMarketplace(DEFAULT_MARKETPLACE_FILTERS);

  const updateFilter = (patch: Partial<typeof marketplace>) =>
    setMarketplace({ ...marketplace, ...patch });

  return (
    <div className="page marketplace-page">
      <section className="hero">
        <div className="hero__content">
          <span className="hero__eyebrow">Collector's Marketplace</span>
          <h1 className="hero__title">
            Find the piece your collection is waiting for.
          </h1>
          <p className="hero__subtitle">
            Browse listings from collectors around the country — every item authenticated by people who obsess over condition.
          </p>
          <div className="hero__search">
            <SearchBar
              value={marketplace.query}
              onChange={(query) => updateFilter({ query })}
              placeholder="Search by title, seller, or location…"
              label="Search listings"
            />
          </div>
        </div>
      </section>

      <div className="page__body">
        <FilterBar
          category={marketplace.category}
          condition={marketplace.condition}
          sort={marketplace.sort}
          onCategoryChange={(category) => updateFilter({ category })}
          onConditionChange={(condition) => updateFilter({ condition })}
          onSortChange={(sort) => updateFilter({ sort })}
          resultCount={total}
          isActive={hasActiveFilters}
          onReset={resetFilters}
        />

        {error && page === 1 ? (
          <ErrorState message={error} onRetry={() => setRetryNonce((n) => n + 1)} />
        ) : (
          <>
            <ProductGrid
              products={products}
              loading={loadingInitial}
              onAddToCollection={(product) => setSelectedProduct(product)}
            >
              {loadingMore && (
                <div className="infinite-spinner" role="status">
                  <LoaderIcon size={20} className="loading__spinner" />
                  <span>Loading more listings…</span>
                </div>
              )}
            </ProductGrid>

            {!loadingInitial && !error && products.length === 0 && (
              <EmptyState
                title="No listings match your search"
                description="Try a different search term, or widen your filters to see more items."
                icon={<TagIcon size={28} />}
                action={
                  hasActiveFilters ? (
                    <Button variant="secondary" icon={<SparkleIcon size={15} />} onClick={resetFilters}>
                      Clear search &amp; filters
                    </Button>
                  ) : undefined
                }
              />
            )}

            {error && page > 1 && (
              <ErrorState
                message={error}
                onRetry={() => setRetryNonce((n) => n + 1)}
                compact
              />
            )}

            <div ref={sentinelRef} aria-hidden />
          </>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}