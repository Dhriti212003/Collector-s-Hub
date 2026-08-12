import { useState } from 'react';
import type { Product } from '../../types';
import type { CollectionId } from '../../types';
import { COLLECTION_META, useCollection } from '../../context/CollectionContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/format';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { SmartImage } from '../common/SmartImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

/**
 * "Add to collection" modal shown from marketplace cards and the product
 * details page. Prevents duplicates, explains existing membership and
 * offers to move the item between collections.
 */
export function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCollection, moveItem, findMembership } = useCollection();
  const { showToast } = useToast();
  const [busy, setBusy] = useState<CollectionId | null>(null);

  if (!product) return null;

  const membership = findMembership(product.id);
  const open = true;

  // Lazy state reset based on the currently rendered product (mirrors open/close cycles).
  const handleClose = () => {
    setBusy(null);
    onClose();
  };

  const handleSelect = (target: CollectionId) => {
    if (busy) return;
    setBusy(target);

    // Simulate a tiny delay so the action feels intentional (mirrors optimistic UX).
    window.setTimeout(() => {
      if (membership && membership !== target) {
        const result = moveItem(membership, target, product.id);
        if (result.ok) {
          showToast(`Moved "${product.title}" to ${COLLECTION_META.find((c) => c.id === target)?.label}.`);
        } else {
          showToast(result.error ?? 'Could not move that item.', 'error');
        }
      } else if (!membership) {
        const result = addToCollection(target, product.id);
        if (result.ok) {
          showToast(`Added "${product.title}" to your ${COLLECTION_META.find((c) => c.id === target)?.label}.`);
        } else {
          showToast(result.error ?? 'Could not add that item.', 'error');
        }
      }
      setBusy(null);
      handleClose();
    }, 250);
  };

  return (
    <Modal open={open} onClose={handleClose} title="Add to collection" size="sm">
      <div className="product-modal__summary">
        <SmartImage src={product.image} alt={product.title} className="product-modal__image" />
        <div>
          <p className="product-modal__title">{product.title}</p>
          <p className="product-modal__meta">
            {formatPrice(product.price)} · {product.condition}
          </p>
          <Badge>{product.category}</Badge>
        </div>
      </div>

      {membership && (
        <p className="product-modal__notice">
          Currently in <strong>{COLLECTION_META.find((c) => c.id === membership)?.label}</strong>. Choose a
          collection below to move it.
        </p>
      )}

      <div className="product-modal__options">
        {COLLECTION_META.map((meta) => {
          const isCurrent = membership === meta.id;
          return (
            <button
              key={meta.id}
              type="button"
              className={`product-modal__option${isCurrent ? ' is-current' : ''}`}
              onClick={() => handleSelect(meta.id)}
              disabled={busy !== null}
            >
              <span className="product-modal__option-icon" aria-hidden>
                {meta.icon}
              </span>
              <span className="product-modal__option-text">
                <strong>{meta.label}</strong>
                <small>
                  {isCurrent
                    ? `Already in ${meta.label}`
                    : membership
                      ? `Move here`
                      : meta.description}
                </small>
              </span>
              {busy === meta.id && <span className="btn__spinner" aria-hidden />}
            </button>
          );
        })}
      </div>
    </Modal>
  );
}