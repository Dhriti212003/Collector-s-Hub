import { useState } from 'react';
import type { CollectionId, Product } from '../../types';
import { COLLECTION_META, useCollection } from '../../context/CollectionContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/format';
import { Modal } from '../common/Modal';
import { SmartImage } from '../common/SmartImage';

interface MoveItemModalProps {
  product: Product | null;
  currentCollection: CollectionId;
  onClose: () => void;
}

export function MoveItemModal({ product, currentCollection, onClose }: MoveItemModalProps) {
  const { moveItem } = useCollection();
  const { showToast } = useToast();
  const [busy, setBusy] = useState<CollectionId | null>(null);

  if (!product) return null;

  const targets = COLLECTION_META.filter((meta) => meta.id !== currentCollection);

  const handleMove = (target: CollectionId) => {
    if (busy) return;
    setBusy(target);

    window.setTimeout(() => {
      const result = moveItem(currentCollection, target, product.id);
      if (result.ok) {
        const label = COLLECTION_META.find((c) => c.id === target)?.label;
        showToast(`Moved "${product.title}" to ${label}.`);
      } else {
        showToast(result.error ?? 'Could not move that item.', 'error');
      }
      setBusy(null);
      onClose();
    }, 250);
  };

  return (
    <Modal open onClose={onClose} title="Move item" size="sm">
      <div className="product-modal__summary">
        <SmartImage src={product.image} alt={product.title} className="product-modal__image" />
        <div>
          <p className="product-modal__title">{product.title}</p>
          <p className="product-modal__meta">
            {formatPrice(product.price)} · Currently in{' '}
            {COLLECTION_META.find((c) => c.id === currentCollection)?.label}
          </p>
        </div>
      </div>

      <div className="product-modal__options">
        {targets.map((meta) => (
          <button
            key={meta.id}
            type="button"
            className="product-modal__option"
            onClick={() => handleMove(meta.id)}
            disabled={busy !== null}
          >
            <span className="product-modal__option-icon" aria-hidden>
              {meta.icon}
            </span>
            <span className="product-modal__option-text">
              <strong>Move to {meta.label}</strong>
              <small>{meta.description}</small>
            </span>
            {busy === meta.id && <span className="btn__spinner" aria-hidden />}
          </button>
        ))}
      </div>
    </Modal>
  );
}