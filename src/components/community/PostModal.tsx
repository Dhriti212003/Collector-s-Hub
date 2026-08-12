import type { Post } from '../../types';
import { useCommunity } from '../../context/CommunityContext';
import { useToast } from '../../context/ToastContext';
import { timeAgo } from '../../utils/format';
import { Badge } from '../common/Badge';
import { BookmarkIcon, HeartIcon } from '../common/Icons';
import { Modal } from '../common/Modal';
import { SmartImage } from '../common/SmartImage';

interface PostModalProps {
  post: Post | null;
  open: boolean;
  onClose: () => void;
}

/**
 * Quick-view modal for a community post — opens from the feed without
 * leaving the page. Full comments live on the post details page.
 */
export function PostModal({ post, open, onClose }: PostModalProps) {
  const { isLiked, isSaved, toggleLike, toggleSave } = useCommunity();
  const { showToast } = useToast();

  if (!post) return null;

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
    <Modal open={open} onClose={onClose} title="Post preview" size="lg">
      <div className="post-modal">
        <div className="post-modal__media">
          <SmartImage src={post.image} alt={post.caption} className="post-modal__image" loading="eager" />
        </div>

        <div className="post-modal__content">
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

          <p className="post-modal__caption">{post.caption}</p>

          <div className="post-modal__actions">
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

          <div className="post-modal__comments">
            {post.comments.length === 0 ? (
              <p className="post-modal__no-comments">No comments yet — be the first to reply.</p>
            ) : (
              post.comments.slice(0, 3).map((comment) => (
                <div key={comment.id} className="comment">
                  <SmartImage src={comment.user.avatar} alt={comment.user.name} className="comment__avatar" />
                  <div className="comment__body">
                    <p className="comment__text">
                      <strong>{comment.user.name}</strong> {comment.text}
                    </p>
                    <span className="comment__time">{timeAgo(comment.createdAt)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}