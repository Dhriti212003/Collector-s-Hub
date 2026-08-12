import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchPost } from '../data/api';
import type { Post } from '../types';
import { useCommunity } from '../context/CommunityContext';
import { useToast } from '../context/ToastContext';
import { timeAgo } from '../utils/format';
import { Badge } from '../components/common/Badge';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { ArrowLeftIcon, BookmarkIcon, HeartIcon } from '../components/common/Icons';
import { DetailSkeleton } from '../components/common/Skeleton';
import { SmartImage } from '../components/common/SmartImage';

export default function PostDetails() {
  const { postId } = useParams<{ postId: string }>();
  const { isLiked, isSaved, toggleLike, toggleSave } = useCommunity();
  const { showToast } = useToast();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);

  useEffect(() => {
    if (!postId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchPost(postId)
      .then((result) => {
        if (!cancelled) setPost(result);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'We could not load that post.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [postId, retryNonce]);

  if (loading) {
    return (
      <div className="page">
        <DetailSkeleton />
      </div>
    );
  }

  if (error && !post) {
    return (
      <div className="page">
        <Link to="/community" className="back-link">
          <ArrowLeftIcon size={16} />
          Back to community
        </Link>
        <ErrorState message={error} onRetry={() => setRetryNonce((n) => n + 1)} />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="page">
        <EmptyState
          title="Post not found"
          description="This post may have been removed or the link is out of date."
          action={
            <Link to="/community" className="btn btn--primary">
              Back to community
            </Link>
          }
        />
      </div>
    );
  }

  const liked = isLiked(post.id);
  const saved = isSaved(post.id);
  const likes = post.likes + (liked ? 1 : 0);

  const handleLike = () => {
    const nowLiked = toggleLike(post.id);
    showToast(nowLiked ? 'You liked this post.' : 'Like removed.', 'info');
  };

  const handleSave = () => {
    const nowSaved = toggleSave(post.id);
    showToast(nowSaved ? 'Post saved for later.' : 'Post removed from saved.', 'info');
  };

  return (
    <div className="page">
      <Link to="/community" className="back-link">
        <ArrowLeftIcon size={16} />
        Back to community
      </Link>

      <article className="post-details">
        <header className="post-card__header">
          <SmartImage src={post.user.avatar} alt={post.user.name} className="post-card__avatar" loading="eager" />
          <div className="post-card__author">
            <span className="post-card__name">{post.user.name}</span>
            <span className="post-card__time">
              <Badge className="post-card__category">{post.category}</Badge>
              <span className="post-card__dot">·</span>
              {timeAgo(post.createdAt)}
            </span>
          </div>
        </header>

        <SmartImage src={post.image} alt={post.caption} className="post-details__image" loading="eager" />

        <div className="post-details__body">
          <p className="post-details__caption">{post.caption}</p>

          <div className="post-details__actions">
            <button
              type="button"
              className={`post-card__action${liked ? ' is-liked' : ''}`}
              onClick={handleLike}
              aria-pressed={liked}
            >
              <HeartIcon size={18} filled={liked} />
              <span>{likes}</span>
            </button>
            <button
              type="button"
              className={`post-card__action${saved ? ' is-saved' : ''}`}
              onClick={handleSave}
              aria-pressed={saved}
            >
              <BookmarkIcon size={17} filled={saved} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <h2 className="post-details__comments-title">Comments ({post.comments.length})</h2>

          {post.comments.length === 0 ? (
            <p className="post-details__no-comments">
              No comments yet. Share your thoughts with the community.
            </p>
          ) : (
            <div className="comment-list">
              {post.comments.map((comment) => (
                <div key={comment.id} className="comment">
                  <SmartImage src={comment.user.avatar} alt={comment.user.name} className="comment__avatar" />
                  <div className="comment__body">
                    <p className="comment__text">
                      <strong>{comment.user.name}</strong> {comment.text}
                    </p>
                    <span className="comment__time">{timeAgo(comment.createdAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}