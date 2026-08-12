import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { COLLECTION_META, useCollection } from '../../context/CollectionContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/format';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { HeartIcon, MapPinIcon, PlusIcon } from '../common/Icons';
import { SmartImage } from '../common/SmartImage';

interface ProductCardProps {
  product: Product;
  onAddToCollection: (product: Product) => void;
}

export function ProductCard({ product, onAddToCollection }: ProductCardProps) {
  const { findMembership, removeFromCollection, addToCollection } = useCollection();
  const { showToast } = useToast();
  const [imageReady, setImageReady] = useState(false);

  const membership = useMemo(() => findMembership(product.id), [findMembership, product.id]);
  const inWishlist = membership === 'wishlist';

  const toggleWishlist = () => {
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
  };

  const handleAdd = () => {
    onAddToCollection(product);
  };

  const membershipLabel = membership ? COLLECTION_META.find((c) => c.id === membership)?.label : null;

  return (
    <article className="product-card">
      <Link className="product-card__media" to={`/marketplace/${product.id}`} aria-label={product.title}>
        <SmartImage
          src={product.image}
          alt={product.title}
          className={`product-card__image${imageReady ? ' is-ready' : ''}`}
          onLoad={() => setImageReady(true)}
        />
        <Badge className="product-card__category">{product.category}</Badge>
        <Badge className={`product-card__condition cond-${product.condition.replace(/\s+/g, '-').toLowerCase()}`}>
          {product.condition}
        </Badge>
      </Link>

      <button
        type="button"
        className={`product-card__wishlist${inWishlist ? ' is-active' : ''}`}
        onClick={toggleWishlist}
        aria-label={inWishlist ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        aria-pressed={inWishlist}
        title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <HeartIcon size={18} filled={inWishlist} />
      </button>

      <div className="product-card__body">
        <h3 className="product-card__title">
          <Link to={`/marketplace/${product.id}`}>{product.title}</Link>
        </h3>

        <p className="product-card__seller">
          {product.seller.name}
          <span className="product-card__dot">·</span>
          <MapPinIcon size={13} />
          {product.location}
        </p>

        <div className="product-card__footer">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <Button
            size="sm"
            variant={membership ? 'outline' : 'secondary'}
            icon={<PlusIcon size={15} />}
            onClick={handleAdd}
          >
            {membership ? `In ${membershipLabel}` : 'Collect'}
          </Button>
        </div>
      </div>
    </article>
  );
}