
import type { CryptoStatusType } from '../types/crypto';

interface CryptoStatusProps {
  status: CryptoStatusType;
  message?: string;
  onRetry?: () => void;
}

function CryptoStatus({ status, message, onRetry }: CryptoStatusProps) {
  if (status === 'success') {
    return null;
  }

  if (status === 'initial') {
    return (
      <p className="status" role="status">
        Preparando cotizaciones...
      </p>
    );
  }

  if (status === 'loading') {
    return (
      <p className="status" role="status" aria-live="polite">
        Consultando cotizaciones...
      </p>
    );
  }

  if (status === 'empty') {
    return (
      <p className="status" role="status">
        No hay cotizaciones disponibles.
      </p>
    );
  }

  if (status === 'error') {
    return (
      <div className="status" role="alert">
        <p>{message ?? 'No pudimos obtener las cotizaciones.'}</p>
        <button type="button" onClick={onRetry}>
          Intentar nuevamente
        </button>
      </div>
    );
  }

  return null;
}

export default CryptoStatus;
