import { useMemo } from 'react';

interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  variant?: 'text' | 'rect' | 'circle';
  className?: string;
}

export function Skeleton({ width = '100%', height, variant = 'rect', className = '' }: SkeletonProps) {
  const style = useMemo(
    () => ({ width, height: height ?? (variant === 'text' ? '0.9em' : undefined) }),
    [width, height, variant],
  );
  return <div className={`skeleton skeleton--${variant} ${className}`} style={style} aria-hidden />;
}

export function ProductCardSkeleton() {
  return (
    <div className="card-skeleton" aria-hidden role="status" aria-label="Loading results">
      <Skeleton height={180} />
      <div className="card-skeleton__body">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="85%" />
        <div className="card-skeleton__row">
          <Skeleton variant="text" width="35%" />
          <Skeleton variant="text" width="20%" />
        </div>
      </div>
    </div>
  );
}

export function PostCardSkeleton() {
  return (
    <div className="card-skeleton" aria-hidden role="status" aria-label="Loading feed">
      <div className="card-skeleton__row" style={{ padding: '0.75rem 1rem' }}>
        <Skeleton variant="circle" width={40} height={40} />
        <div style={{ flex: 1 }}>
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="25%" />
        </div>
      </div>
      <Skeleton height={200} />
      <div className="card-skeleton__body">
        <Skeleton variant="text" width="90%" />
        <Skeleton variant="text" width="60%" />
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="detail-skeleton" role="status" aria-label="Loading details">
      <div className="detail-skeleton__media">
        <Skeleton />
      </div>
      <div className="detail-skeleton__info">
        <Skeleton variant="text" width="55%" />
        <div className="detail-skeleton__row">
          <Skeleton variant="text" width="30%" />
          <Skeleton variant="text" width="18%" />
        </div>
        <Skeleton variant="text" width="92%" />
        <Skeleton variant="text" width="88%" />
        <Skeleton variant="text" width="70%" />
        <div className="detail-skeleton__row">
          <Skeleton width={140} height={42} />
          <Skeleton width={140} height={42} />
        </div>
      </div>
    </div>
  );
}

export function CollectionItemSkeleton() {
  return (
    <div className="card-skeleton" aria-hidden role="status" aria-label="Loading collection">
      <Skeleton height={130} />
      <div className="card-skeleton__body">
        <Skeleton variant="text" width="70%" />
        <Skeleton variant="text" width="45%" />
      </div>
    </div>
  );
}