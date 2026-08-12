import { useMemo, useState } from 'react';
import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Post } from '../../types';
import { useCommunity } from '../../context/CommunityContext';
import { useToast } from '../../context/ToastContext';
import { timeAgo } from '../../utils/format';
import { Badge } from '../common/Badge';
import { BookmarkIcon, HeartIcon } from '../common/Icons';
import { SmartImage } from '../common/SmartImage';

interface PostCardProps {
  post: Post;
  onQuickView: (post: Post) => void;
  showCommentSummary?: boolean;
}

export function PostCard({ post, onQuickView, showCommentSummary = true }: PostCardProps) {
  const { isLiked, isSaved, toggleLike, toggleSave } = useCommunity();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const liked = isLiked(post.id);
  const saved = isSaved(post.id);
  const likes = useMemo(() => post.likes + (liked ? 1 : 0), [post.likes, liked]);
  const [imageReady, setImageReady] = useState(false);

  const handleLike = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const nowLiked = toggleLike(post.id);
    showToast(nowLiked ? 'You liked this post.' : 'Like removed.', 'info');
  };

  const handleSave = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const nowSaved = toggleSave(post.id);
    showToast(nowSaved ? 'Post saved for later.' : 'Post removed from saved.', 'info');
  };

  const handleQuickView = () => onQuickView(post);

  const handleOpenFull = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/community/${post.id}`);
  };

  return (
    <article className="post-card">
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

      <button
        type="button"
        className="post-card__media"
        onClick={handleQuickView}
        aria-label={`Quick view post by ${post.user.name}`}
      >
        <SmartImage
          src={post.image}
          alt={post.caption}
          className={`post-card__image${imageReady ? ' is-ready' : ''}`}
          onLoad={() => setImageReady(true)}
        />
      </button>

      <div className="post-card__body">
        <button type="button" className="post-card__caption" onClick={handleQuickView}>
          <strong className="post-card__caption-name">{post.user.name}</strong>{' '}
          <span>{post.caption}</span>
        </button>

        <footer className="post-card__actions">
          <div className="post-card__stats">
            <button
              type="button"
              className={`post-card__action${liked ? ' is-liked' : ''}`}
              onClick={handleLike}
              aria-pressed={liked}
              aria-label={liked ? 'Unlike this post' : 'Like this post'}
              title={liked ? 'Unlike' : 'Like'}
            >
              <HeartIcon size={18} filled={liked} />
              <span>{likes}</span>
            </button>

            <button
              type="button"
              className="post-card__action"
              onClick={handleOpenFull}
              aria-label="Open post details"
              title="Open post details"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>{post.comments.length}</span>
            </button>

            <button
              type="button"
              className={`post-card__action${saved ? ' is-saved' : ''}`}
              onClick={handleSave}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from saved posts' : 'Save this post'}
              title={saved ? 'Unsave post' : 'Save post'}
            >
              <BookmarkIcon size={17} filled={saved} />
            </button>
          </div>

          {showCommentSummary && post.comments.length > 0 && (
            <button type="button" className="post-card__view-all" onClick={handleOpenFull}>
              View all {post.comments.length} comment{post.comments.length === 1 ? '' : 's'}
            </button>
          )}
        </footer>
      </div>
    </article>
  );
}