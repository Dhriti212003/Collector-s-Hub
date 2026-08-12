import type { ReactNode } from 'react';
import type { Post } from '../../types';
import { PostCardSkeleton } from '../common/Skeleton';
import { PostCard } from './PostCard';

interface PostGridProps {
  posts: Post[];
  loading: boolean;
  skeletonCount?: number;
  onQuickView: (post: Post) => void;
  children?: ReactNode;
}

export function PostGrid({ posts, loading, skeletonCount = 4, onQuickView, children }: PostGridProps) {
  if (loading && posts.length === 0) {
    return (
      <div className="post-feed" aria-busy="true">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <PostCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="post-feed">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onQuickView={onQuickView} />
      ))}
      {children}
    </div>
  );
}