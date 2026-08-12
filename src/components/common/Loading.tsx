import { LoaderIcon } from './Icons';

interface LoadingProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  centered?: boolean;
}

export function Loading({ label = 'Loading…', size = 'md', centered = false }: LoadingProps) {
  return (
    <div className={`loading${centered ? ' loading--centered' : ''}`} role="status">
      <LoaderIcon className={`loading__spinner loading__spinner--${size}`} size={size === 'lg' ? 32 : 20} />
      <span className="loading__label">{label}</span>
    </div>
  );
}