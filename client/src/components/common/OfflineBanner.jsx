import { useEffect, useState } from 'react';

export default function OfflineBanner() {
  const [offline, setOffline] = useState(typeof navigator !== 'undefined' ? !navigator.onLine : false);

  useEffect(() => {
    const goOffline = () => setOffline(true);
    const goOnline = () => setOffline(false);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="pc-alert pc-alert-warning" role="status">
      <span className="pc-alert__icon" aria-hidden="true">⚠</span>
      <div className="pc-alert__body">
        <strong className="pc-alert__title">Sin conexión</strong>
        <div className="pc-alert__message">
          Estás fuera de línea. Algunas acciones no se sincronizarán hasta recuperar conexión.
        </div>
      </div>
    </div>
  );
}
