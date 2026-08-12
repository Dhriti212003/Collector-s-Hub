import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CollectionId, Collections } from '../types';

interface AddResult {
  ok: boolean;
  error?: string;
  existingCollection?: CollectionId;
}

interface MoveResult {
  ok: boolean;
  error?: string;
}

interface CollectionContextValue {
  collections: Collections;
  addToCollection: (collectionId: CollectionId, productId: string) => AddResult;
  removeFromCollection: (collectionId: CollectionId, productId: string) => void;
  moveItem: (from: CollectionId, to: CollectionId, productId: string) => MoveResult;
  findMembership: (productId: string) => CollectionId | null;
  isInCollection: (collectionId: CollectionId, productId: string) => boolean;
}

export const COLLECTION_META: { id: CollectionId; label: string; icon: string; description: string }[] = [
  {
    id: 'owned',
    label: 'Owned',
    icon: '🫙',
    description: 'Items already in your hands',
  },
  {
    id: 'wishlist',
    label: 'Wishlist',
    icon: '🌟',
    description: 'Items you are hunting for',
  },
  {
    id: 'selling',
    label: 'Selling',
    icon: '🏷️',
    description: 'Items you are looking to part with',
  },
];

const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toISOString();

const DEFAULT_COLLECTIONS: Collections = {
  owned: [
    { productId: 'p-n64', addedAt: daysAgo(40) },
    { productId: 'p-wheat-penny', addedAt: daysAgo(33) },
    { productId: 'p-ecto1', addedAt: daysAgo(21) },
  ],
  wishlist: [
    { productId: 'p-charizard', addedAt: daysAgo(12) },
    { productId: 'p-barbie', addedAt: daysAgo(8) },
  ],
  selling: [{ productId: 'p-batman-66', addedAt: daysAgo(5) }],
};

const STORAGE_KEY = 'collectors-hub:collections';

const CollectionContext = createContext<CollectionContextValue | null>(null);

export function CollectionProvider({ children }: { children: ReactNode }) {
  const [collections, setCollections] = useLocalStorage<Collections>(STORAGE_KEY, DEFAULT_COLLECTIONS);

  const findMembership = (productId: string): CollectionId | null => {
    for (const id of ['owned', 'wishlist', 'selling'] as const) {
      if (collections[id].some((item) => item.productId === productId)) return id;
    }
    return null;
  };

  const isInCollection = (collectionId: CollectionId, productId: string): boolean =>
    collections[collectionId].some((item) => item.productId === productId);

  const addToCollection = (collectionId: CollectionId, productId: string): AddResult => {
    const existing = findMembership(productId);

    if (existing === collectionId) {
      return {
        ok: false,
        error: 'already-in',
        existingCollection: collectionId,
      };
    }

    if (existing) {
      return {
        ok: false,
        error: 'in-other',
        existingCollection: existing,
      };
    }

    setCollections((prev) => ({
      ...prev,
      [collectionId]: [...prev[collectionId], { productId, addedAt: new Date().toISOString() }],
    }));
    return { ok: true };
  };

  const removeFromCollection = (collectionId: CollectionId, productId: string) => {
    setCollections((prev) => ({
      ...prev,
      [collectionId]: prev[collectionId].filter((item) => item.productId !== productId),
    }));
  };

  const moveItem = (from: CollectionId, to: CollectionId, productId: string): MoveResult => {
    if (from === to) {
      return { ok: false, error: 'It is already in that collection.' };
    }
    if (!isInCollection(from, productId)) {
      return { ok: false, error: 'This item is no longer in the source collection.' };
    }
    if (isInCollection(to, productId)) {
      return { ok: false, error: 'This item is already in the destination collection.' };
    }

    setCollections((prev) => ({
      ...prev,
      [from]: prev[from].filter((item) => item.productId !== productId),
      [to]: [...prev[to], { productId, addedAt: new Date().toISOString() }],
    }));
    return { ok: true };
  };

  return (
    <CollectionContext.Provider
      value={{
        collections,
        addToCollection,
        removeFromCollection,
        moveItem,
        findMembership,
        isInCollection,
      }}
    >
      {children}
    </CollectionContext.Provider>
  );
}

export function useCollection(): CollectionContextValue {
  const ctx = useContext(CollectionContext);
  if (!ctx) {
    throw new Error('useCollection must be used within a CollectionProvider');
  }
  return ctx;
}