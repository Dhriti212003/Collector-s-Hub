import { AlertIcon, RefreshIcon } from './Icons';
import { Button } from './Button';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  compact?: boolean;
}

export function ErrorState({ message = 'Something went wrong while loading this content.', onRetry, compact = false }: ErrorStateProps) {
  return (
    <div className={`error-state${compact ? ' error-state--compact' : ''}`} role="alert">
      <div className="error-state__icon" aria-hidden>
        <AlertIcon size={28} />
      </div>
      <h3 className="error-state__title">We hit a snag</h3>
      <p className="error-state__message">{message}</p>
      {onRetry && (
        <Button variant="secondary" icon={<RefreshIcon size={16} />} onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}