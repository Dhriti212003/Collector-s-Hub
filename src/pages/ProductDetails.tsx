import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProduct, fetchRelatedProducts } from '../data/api';
import type { Product as ProductType } from '../types';
import { COLLECTION_META, useCollection } from '../context/CollectionContext';
import { useToast } from '../context/ToastContext';
import { formatDate, formatPrice, timeAgo } from '../utils/format';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import {
  ArrowLeftIcon,
  ClockIcon,
  HeartIcon,
  MapPinIcon,
  PlusIcon,
  StarIcon,
  TagIcon,
} from '../components/common/Icons';
import { DetailSkeleton } from '../components/common/Skeleton';
import { SmartImage } from '../components/common/SmartImage';
import { ProductCard } from '../components/marketplace/ProductCard';
import { ProductModal } from '../components/marketplace/ProductModal';

export default function ProductDetails() {
  const { productId } = useParams<{ productId: string }>();
  const { addToCollection, findMembership, removeFromCollection } = useCollection();
  const { showToast } = useToast();

  const [product, setProduct] = useState<ProductType | null>(null);
  const [related, setRelated] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);
  const [modalProduct, setModalProduct] = useState<ProductType | null>(null);

  useEffect(() => {
    if (!productId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchProduct(productId)
      .then((result) => {
        if (cancelled) return;
        setProduct(result);
        return fetchRelatedProducts(result);
      })
      .then((relatedResult) => {
        if (cancelled || !relatedResult) return;
        setRelated(relatedResult);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'We could not load that listing.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [productId, retryNonce]);

  const membership = product ? findMembership(product.id) : null;
  const inWishlist = membership === 'wishlist';

  const toggleWishlist = useCallback(() => {
    if (!product) return;
    if (inWishlist) {
      removeFromCollection('wishlist', product.id);
      showToast(`Removed "${product.title}" from your wishlist.`, 'info');
    } else {
      const result = addToCollection('wishlist', product.id);
      if (result.ok) {
        showToast(`Added "${product.title}" to your wishlist.`);
      } else if (result.existingCollection) {
        const label = COLLECTION_META.find((c) => c.id === result.existingCollection)?.label;
        showToast(`Already in your ${label} collection — move it instead.`, 'error');
      }
    }
  }, [product, inWishlist, addToCollection, removeFromCollection, showToast]);

  if (loading) {
    return (
      <div className="page">
        <DetailSkeleton />
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="page">
        <Link to="/marketplace" className="back-link">
          <ArrowLeftIcon size={16} />
          Back to marketplace
        </Link>
        <ErrorState message={error} onRetry={() => setRetryNonce((n) => n + 1)} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page">
        <EmptyState
          title="Listing not found"
          description="This listing may have been removed or the link is out of date."
          action={
            <Link to="/marketplace" className="btn btn--primary">
              Browse marketplace
            </Link>
          }
        />
      </div>
    );
  }

  const membershipLabel = membership ? COLLECTION_META.find((c) => c.id === membership)?.label : null;

  return (
    <div className="page">
      <Link to="/marketplace" className="back-link">
        <ArrowLeftIcon size={16} />
        Back to marketplace
      </Link>

      <article className="product-details">
        <div className="product-details__media">
          <SmartImage src={product.image} alt={product.title} className="product-details__image" loading="eager" />
        </div>

        <div className="product-details__info">
          <div className="product-details__badges">
            <Badge>{product.category}</Badge>
            <Badge tone="accent">{product.condition}</Badge>
            {product.year && <Badge tone="warn">{product.year}</Badge>}
          </div>

          <h1 className="product-details__title">{product.title}</h1>

          <p className="product-details__price">{formatPrice(product.price)}</p>

          <div className="product-details__facts">
            <span>
              <ClockIcon size={15} />
              Listed {timeAgo(product.createdAt)}
            </span>
            <span>
              <MapPinIcon size={15} />
              {product.location}
            </span>
          </div>

          <div className="seller-card">
            <SmartImage src={product.seller.avatar} alt={product.seller.name} className="seller-card__avatar" />
            <div className="seller-card__info">
              <span className="seller-card__name">{product.seller.name}</span>
              <span className="seller-card__rating">
                <StarIcon size={13} />
                {product.seller.rating.toFixed(1)} seller rating
              </span>
            </div>
            <Badge tone="success">Verified</Badge>
          </div>

          <p className="product-details__description">{product.description}</p>

          {product.tags && (
            <div className="product-details__tags">
              {product.tags.map((tag) => (
                <span key={tag} className="chip">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="product-details__actions">
            <Button icon={<PlusIcon size={16} />} onClick={() => setModalProduct(product)}>
              {membership ? `In ${membershipLabel} — manage` : 'Add to collection'}
            </Button>
            <Button
              variant={inWishlist ? 'primary' : 'outline'}
              icon={<HeartIcon size={16} filled={inWishlist} />}
              onClick={toggleWishlist}
            >
              {inWishlist ? 'In wishlist' : 'Add to wishlist'}
            </Button>
          </div>

          <p className="product-details__listed">
            Added to marketplace on {formatDate(product.createdAt)}
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <section className="related" aria-label="Similar listings">
          <h2 className="section-title">Other items you might like</h2>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} onAddToCollection={(p) => setModalProduct(p)} />
            ))}
          </div>
        </section>
      )}

      {related.length === 0 && !error && (
        <div className="related-empty" role="status">
          <TagIcon size={16} />
          No similar listings right now — check back soon.
        </div>
      )}

      <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
    </div>
  );
}