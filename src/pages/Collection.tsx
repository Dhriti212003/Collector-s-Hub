import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { CollectionId, CollectionSortOption, Product } from '../types';
import { CATEGORIES } from '../types';
import { COLLECTION_META, useCollection } from '../context/CollectionContext';
import { estimateValue, formatValue } from '../utils/format';
import { PRODUCT_MAP } from '../data/products';
import { CollectionCard } from '../components/collection/CollectionCard';
import { CollectionTabs } from '../components/collection/CollectionTabs';
import { MoveItemModal } from '../components/collection/MoveItemModal';
import { EmptyState } from '../components/common/EmptyState';
import { SearchBar } from '../components/common/SearchBar';
import { useDebounce } from '../hooks/useDebounce';
import { PackageIcon, SparkleIcon, TrendingUpIcon } from '../components/common/Icons';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface CollectionEntry {
  product: Product;
  addedAt: string;
  value: number;
}

const SORT_OPTIONS: Array<{ value: CollectionSortOption; label: string }> = [
  { value: 'date-desc', label: 'Recently added' },
  { value: 'date-asc', label: 'Oldest first' },
  { value: 'value-desc', label: 'Est. value: high to low' },
  { value: 'value-asc', label: 'Est. value: low to high' },
  { value: 'title-asc', label: 'Title: A to Z' },
];

export default function Collection() {
  const { collections } = useCollection();
  const [activeTab, setActiveTab] = useLocalStorage<CollectionId>('collectors-hub:active-tab', 'owned');
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 250);
  const [category, setCategory] = useState<'all' | (typeof CATEGORIES)[number]>('all');
  const [sort, setSort] = useState<CollectionSortOption>('date-desc');
  const [moveProduct, setMoveProduct] = useState<Product | null>(null);

  const counts = useMemo(
    () => ({
      owned: collections.owned.length,
      wishlist: collections.wishlist.length,
      selling: collections.selling.length,
    }),
    [collections],
  );

  const entries = useMemo<CollectionEntry[]>(() => {
    const items = collections[activeTab];
    const result: CollectionEntry[] = [];

    for (const item of items) {
      const product = PRODUCT_MAP[item.productId];
      if (!product) continue;
      result.push({ product, addedAt: item.addedAt, value: estimateValue(product, activeTab) });
    }

    const q = debouncedQuery.trim().toLowerCase();
    const filtered = result.filter(
      (entry) =>
        (q === '' || entry.product.title.toLowerCase().includes(q)) &&
        (category === 'all' || entry.product.category === category),
    );

    switch (sort) {
      case 'date-asc':
        return filtered.sort((a, b) => a.addedAt.localeCompare(b.addedAt));
      case 'value-desc':
        return filtered.sort((a, b) => b.value - a.value);
      case 'value-asc':
        return filtered.sort((a, b) => a.value - b.value);
      case 'title-asc':
        return filtered.sort((a, b) => a.product.title.localeCompare(b.product.title));
      case 'date-desc':
      default:
        return filtered.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    }
  }, [collections, activeTab, debouncedQuery, category, sort]);

  const totalValue = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.value, 0),
    [entries],
  );

  const activeMeta = COLLECTION_META.find((meta) => meta.id === activeTab);
  const hasActiveFilters = debouncedQuery.trim() !== '' || category !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <div className="page collection-page">
      <header className="page-header page-header--split">
        <div>
          <span className="page-header__eyebrow">My Collection</span>
          <h1 className="page-header__title">{activeMeta?.label ?? 'Collection'}</h1>
          <p className="page-header__subtitle">{activeMeta?.description}</p>
        </div>
        <div className="collection-stats" aria-label="Collection stats">
          <div className="collection-stats__stat">
            <span className="collection-stats__value">{entries.length}</span>
            <span className="collection-stats__label">items shown</span>
          </div>
          <div className="collection-stats__stat">
            <span className="collection-stats__value">{formatValue(totalValue)}</span>
            <span className="collection-stats__label">est. value</span>
          </div>
        </div>
      </header>

      <CollectionTabs active={activeTab} counts={counts} onChange={setActiveTab} />

      <div className="collection-toolbar">
        <div className="collection-toolbar__search">
          <SearchBar
            value={query}
            onChange={(value) => setQuery(value)}
            placeholder={`Search your ${activeMeta?.label.toLowerCase() ?? 'collection'}…`}
            label="Search collection"
          />
        </div>

        <label className="filter-select">
          <span className="visually-hidden">Filter by category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as (typeof CATEGORIES)[number] | 'all')}
            className="filter-select__control"
            aria-label="Filter by category"
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-select">
          <span className="visually-hidden">Sort items</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as CollectionSortOption)}
            className="filter-select__control"
            aria-label="Sort items"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {entries.length === 0 ? (
        hasActiveFilters ? (
          <EmptyState
            title="Nothing matches those filters"
            description={`No ${activeMeta?.label.toLowerCase()} items match your search and category.`}
            icon={<SparkleIcon size={28} />}
            action={
              <button type="button" className="btn btn--secondary" onClick={resetFilters}>
                Clear filters
              </button>
            }
          />
        ) : (
          <EmptyState
            title={`Your ${activeMeta?.label.toLowerCase() ?? 'collection'} is empty`}
            description="Find something you love in the marketplace and add it here."
            icon={<PackageIcon size={28} />}
            action={
              <Link to="/marketplace" className="btn btn--primary">
                Browse the marketplace
              </Link>
            }
          />
        )
      ) : (
        <>
          <div className="collection-grid">
            {entries.map((entry) => (
              <CollectionCard
                key={entry.product.id}
                product={entry.product}
                collectionId={activeTab}
                addedAt={entry.addedAt}
                estimatedValue={entry.value}
                onMove={(product) => setMoveProduct(product)}
              />
            ))}
          </div>

          <p className="collection-note">
            <TrendingUpIcon size={14} />
            Estimated values are playful mock figures generated from listing prices — not financial advice.
          </p>
        </>
      )}

      <MoveItemModal
        product={moveProduct}
        currentCollection={activeTab}
        onClose={() => setMoveProduct(null)}
      />
    </div>
  );
}

