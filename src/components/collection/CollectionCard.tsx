import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { CollectionId, Product } from '../../types';
import { useCollection } from '../../context/CollectionContext';
import { useToast } from '../../context/ToastContext';
import { formatDate, formatValue } from '../../utils/format';
import { Badge } from '../common/Badge';
import { MoveIcon, TrashIcon } from '../common/Icons';
import { SmartImage } from '../common/SmartImage';

interface CollectionCardProps {
  product: Product;
  collectionId: CollectionId;
  addedAt: string;
  estimatedValue: number;
  onMove: (product: Product) => void;
}

export function CollectionCard({ product, collectionId, addedAt, estimatedValue, onMove }: CollectionCardProps) {
  const { removeFromCollection } = useCollection();
  const { showToast } = useToast();

  const [confirmingRemove, setConfirmingRemove] = useState(false);
  const confirmTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (confirmTimer.current) window.clearTimeout(confirmTimer.current);
    };
  }, []);

  const handleRemove = () => {
    if (!confirmingRemove) {
      setConfirmingRemove(true);
      confirmTimer.current = window.setTimeout(() => setConfirmingRemove(false), 3000);
      return;
    }

    if (confirmTimer.current) window.clearTimeout(confirmTimer.current);
    removeFromCollection(collectionId, product.id);
    showToast(`Removed "${product.title}" from your collection.`, 'info');
  };

  return (
    <article className="collection-card">
      <Link className="collection-card__media" to={`/marketplace/${product.id}`} aria-label={product.title}>
        <SmartImage src={product.image} alt={product.title} className="collection-card__image" />
        <Badge className="collection-card__category">{product.category}</Badge>
      </Link>

      <div className="collection-card__body">
        <h3 className="collection-card__title">
          <Link to={`/marketplace/${product.id}`}>{product.title}</Link>
        </h3>

        <dl className="collection-card__facts">
          <div>
            <dt>Date added</dt>
            <dd>{formatDate(addedAt)}</dd>
          </div>
          <div>
            <dt>Est. value</dt>
            <dd className="collection-card__value">{formatValue(estimatedValue)}</dd>
          </div>
        </dl>

        <div className="collection-card__actions">
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onMove(product)}>
            <MoveIcon size={14} />
            Move
          </button>
          <button
            type="button"
            className={`btn btn--ghost btn--sm${confirmingRemove ? ' btn--danger confirm' : ''}`}
            onClick={handleRemove}
            aria-label={confirmingRemove ? `Confirm removal of ${product.title}` : `Remove ${product.title}`}
          >
            <TrashIcon size={14} />
            {confirmingRemove ? 'Confirm?' : 'Remove'}
          </button>
        </div>
      </div>
    </article>
  );
}