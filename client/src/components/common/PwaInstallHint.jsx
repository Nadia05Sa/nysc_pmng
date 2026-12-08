import { useEffect, useState } from 'react';

const STORAGE_KEY = 'pc_pwa_hint_dismissed';

export default function PwaInstallHint() {
  const [deferred, setDeferred] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === '1') return undefined;

    const onPrompt = (event) => {
      event.preventDefault();
      setDeferred(event);
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, '1');
    setVisible(false);
  };

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
    dismiss();
  };

  return (
    <div className="pc-card pc-install-hint">
      <p className="pc-section-title">Instalar PediControl</p>
      <p className="pc-help">
        Agrega la app a tu dispositivo para un acceso más rápido y uso sin pestaña del navegador.
      </p>
      <div className="pc-actions-row">
        <button type="button" className="pc-btn pc-btn-primary" onClick={install}>
          Instalar
        </button>
        <button type="button" className="pc-btn pc-btn-outline" onClick={dismiss}>
          Ahora no
        </button>
      </div>
    </div>
  );
}
