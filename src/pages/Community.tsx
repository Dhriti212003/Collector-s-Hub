import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchPosts } from '../data/api';
import type { Post } from '../types';
import { CATEGORIES } from '../types';
import { communitySignature, DEFAULT_COMMUNITY_FILTERS, useFilters } from '../context/FiltersContext';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { LoaderIcon, SearchIcon, SparkleIcon } from '../components/common/Icons';
import { SearchBar } from '../components/common/SearchBar';
import { PostGrid } from '../components/community/PostGrid';
import { PostModal } from '../components/community/PostModal';

const PAGE_SIZE = 5;

export default function Community() {
  const { community, setCommunity } = useFilters();
  const signature = communitySignature(community);

  const [posts, setPosts] = useState<Post[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);
  const [previewPost, setPreviewPost] = useState<Post | null>(null);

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

    fetchPosts({
      query: community.query,
      category: community.category,
      page,
      pageSize: PAGE_SIZE,
    })
      .then((result) => {
        if (requestId.current !== id) return;
        setPosts((prev) => (page === 1 ? result.items : [...prev, ...result.items]));
        setHasMore(result.hasMore);
        setError(null);
      })
      .catch((err: unknown) => {
        if (requestId.current !== id) return;
        setError(err instanceof Error ? err.message : 'Something went wrong while loading the feed.');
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

  const hasActiveFilters = community.query.trim() !== '' || community.category !== 'all';

  const resetFilters = () => setCommunity(DEFAULT_COMMUNITY_FILTERS);

  const updateFilter = (patch: Partial<typeof community>) =>
    setCommunity({ ...community, ...patch });

  return (
    <div className="page community-page">
      <header className="page-header">
        <span className="page-header__eyebrow">Community</span>
        <h1 className="page-header__title">What collectors are sharing</h1>
        <p className="page-header__subtitle">
          Finds, restorations, and humble brags from the community.
        </p>
      </header>

      <div className="community-toolbar">
        <div className="community-toolbar__search">
          <SearchBar
            value={community.query}
            onChange={(query) => updateFilter({ query })}
            placeholder="Search posts, captions, or users…"
            label="Search posts"
          />
        </div>

        <div className="category-chips" role="group" aria-label="Filter posts by category">
          <button
            type="button"
            className={`chip-btn${community.category === 'all' ? ' is-active' : ''}`}
            onClick={() => updateFilter({ category: 'all' })}
          >
            All
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`chip-btn${community.category === category ? ' is-active' : ''}`}
              onClick={() => updateFilter({ category })}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {error && page === 1 ? (
        <ErrorState message={error} onRetry={() => setRetryNonce((n) => n + 1)} />
      ) : (
        <>
          <PostGrid posts={posts} loading={loadingInitial} onQuickView={(post) => setPreviewPost(post)}>
            {loadingMore && (
              <div className="infinite-spinner" role="status">
                <LoaderIcon size={20} className="loading__spinner" />
                <span>Loading more posts…</span>
              </div>
            )}
          </PostGrid>

          {!loadingInitial && !error && posts.length === 0 && (
            <EmptyState
              title="No posts match your search"
              description="Try a different search term or pick another category."
              icon={<SearchIcon size={28} />}
              action={
                hasActiveFilters ? (
                  <Button variant="secondary" icon={<SparkleIcon size={15} />} onClick={resetFilters}>
                    Clear filters
                  </Button>
                ) : (
                  <p className="empty-state__hint">Check back soon — the community is always posting.</p>
                )
              }
            />
          )}

          {error && page > 1 && (
            <ErrorState message={error} onRetry={() => setRetryNonce((n) => n + 1)} compact />
          )}

          <div ref={sentinelRef} aria-hidden />
        </>
      )}

      <PostModal post={previewPost} open={previewPost !== null} onClose={() => setPreviewPost(null)} />
    </div>
  );
}