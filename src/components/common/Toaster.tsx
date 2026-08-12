import { useToast } from '../../context/ToastContext';
import { AlertIcon, CheckIcon, CloseIcon, SparkleIcon } from './Icons';

const TOAST_ICONS = {
  success: <CheckIcon size={16} />,
  error: <AlertIcon size={16} />,
  info: <SparkleIcon size={16} />,
};

export function Toaster() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="toaster" role="region" aria-label="Notifications" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.type}`} role="status">
          <span className="toast__icon" aria-hidden>
            {TOAST_ICONS[toast.type]}
          </span>
          <span className="toast__message">{toast.message}</span>
          <button
            type="button"
            className="toast__dismiss"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}