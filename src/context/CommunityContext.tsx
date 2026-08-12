import { createContext, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface CommunityContextValue {
  likedPosts: Set<string>;
  savedPosts: Set<string>;
  isLiked: (postId: string) => boolean;
  isSaved: (postId: string) => boolean;
  toggleLike: (postId: string) => boolean;
  toggleSave: (postId: string) => boolean;
}

const CommunityContext = createContext<CommunityContextValue | null>(null);

export function CommunityProvider({ children }: { children: ReactNode }) {
  const [likedPosts, setLikedPosts] = useLocalStorage<string[]>('collectors-hub:liked-posts', []);
  const [savedPosts, setSavedPosts] = useLocalStorage<string[]>('collectors-hub:saved-posts', []);

  const value = useMemo<CommunityContextValue>(() => {
    const likedSet = new Set(likedPosts);
    const savedSet = new Set(savedPosts);

    const isLiked = (postId: string) => likedSet.has(postId);
    const isSaved = (postId: string) => savedSet.has(postId);

    const toggleLike = (postId: string): boolean => {
      const next = new Set(likedPosts);
      if (next.has(postId)) {
        next.delete(postId);
        setLikedPosts([...next]);
        return false;
      }
      next.add(postId);
      setLikedPosts([...next]);
      return true;
    };

    const toggleSave = (postId: string): boolean => {
      const next = new Set(savedPosts);
      if (next.has(postId)) {
        next.delete(postId);
        setSavedPosts([...next]);
        return false;
      }
      next.add(postId);
      setSavedPosts([...next]);
      return true;
    };

    return { likedPosts: likedSet, savedPosts: savedSet, isLiked, isSaved, toggleLike, toggleSave };
  }, [likedPosts, savedPosts, setLikedPosts, setSavedPosts]);

  return <CommunityContext.Provider value={value}>{children}</CommunityContext.Provider>;
}

export function useCommunity(): CommunityContextValue {
  const ctx = useContext(CommunityContext);
  if (!ctx) {
    throw new Error('useCommunity must be used within a CommunityProvider');
  }
  return ctx;
}