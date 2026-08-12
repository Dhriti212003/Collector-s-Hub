import { useState } from 'react';
import { ImageIcon } from './Icons';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
}

/**
 * Image with graceful failure handling: if the source cannot be loaded
 * (404, offline, empty src) we render a branded placeholder instead of a
 * broken image icon.
 */
export function SmartImage({ src, alt, className, loading = 'lazy', onLoad }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`img-fallback${className ? ` ${className}` : ''}`} role="img" aria-label={alt}>
        <ImageIcon size={28} />
        <span className="img-fallback__hint">Image unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onLoad={onLoad}
      onError={() => setFailed(true)}
    />
  );
}