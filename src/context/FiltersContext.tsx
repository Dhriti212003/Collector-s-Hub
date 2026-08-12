import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Category, Condition, SortOption } from '../types';

export interface MarketplaceFilters {
  query: string;
  category: Category | 'all';
  condition: Condition | 'all';
  sort: SortOption;
}

export const DEFAULT_MARKETPLACE_FILTERS: MarketplaceFilters = {
  query: '',
  category: 'all',
  condition: 'all',
  sort: 'newest',
};

export interface CommunityFilters {
  query: string;
  category: Category | 'all';
}

export const DEFAULT_COMMUNITY_FILTERS: CommunityFilters = {
  query: '',
  category: 'all',
};

interface FiltersContextValue {
  marketplace: MarketplaceFilters;
  setMarketplace: (filters: MarketplaceFilters) => void;
  community: CommunityFilters;
  setCommunity: (filters: CommunityFilters) => void;
}

const FiltersContext = createContext<FiltersContextValue | null>(null);

function loadFromSession<T>(key: string, fallback: T): T {
  try {
    const stored = window.sessionStorage.getItem(key);
    return stored ? { ...fallback, ...(JSON.parse(stored) as Partial<T>) } : fallback;
  } catch {
    return fallback;
  }
}

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [marketplace, setMarketplaceState] = useState<MarketplaceFilters>(() =>
    loadFromSession('collectors-hub:filters-marketplace', DEFAULT_MARKETPLACE_FILTERS),
  );
  const [community, setCommunityState] = useState<CommunityFilters>(() =>
    loadFromSession('collectors-hub:filters-community', DEFAULT_COMMUNITY_FILTERS),
  );

  const value = useMemo<FiltersContextValue>(() => {
    const setMarketplace = (filters: MarketplaceFilters) => {
      setMarketplaceState(filters);
      try {
        window.sessionStorage.setItem('collectors-hub:filters-marketplace', JSON.stringify(filters));
      } catch {
        /* best effort */
      }
    };

    const setCommunity = (filters: CommunityFilters) => {
      setCommunityState(filters);
      try {
        window.sessionStorage.setItem('collectors-hub:filters-community', JSON.stringify(filters));
      } catch {
        /* best effort */
      }
    };

    return { marketplace, setMarketplace, community, setCommunity };
  }, [marketplace, community]);

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

export function useFilters(): FiltersContextValue {
  const ctx = useContext(FiltersContext);
  if (!ctx) {
    throw new Error('useFilters must be used within a FiltersProvider');
  }
  return ctx;
}

export function marketplaceSignature(filters: MarketplaceFilters): string {
  return JSON.stringify([filters.query, filters.category, filters.condition, filters.sort]);
}

export function communitySignature(filters: CommunityFilters): string {
  return JSON.stringify([filters.query, filters.category]);
}