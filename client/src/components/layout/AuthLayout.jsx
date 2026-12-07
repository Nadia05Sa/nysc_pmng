import OfflineBanner from '../common/OfflineBanner';

export default function AuthLayout({ children, panelTitle, panelText }) {
  return (
    <div className="pc-app pc-auth-shell">
      <div className="pc-auth">
        <OfflineBanner />
        {children}
      </div>
      <aside className="pc-auth-panel" aria-hidden="false">
        <p className="pc-role-chip" style={{ marginBottom: 16, width: 'fit-content' }}>
          Vista web
        </p>
        <h2>{panelTitle || 'PediControl en escritorio'}</h2>
        <p>
          {panelText ||
            'La misma experiencia calmada de la app móvil, con navegación lateral y más espacio para listados, formularios y resúmenes.'}
        </p>
        <div className="pc-profile-pills">
          <span className="pc-badge">Pediatra</span>
          <span className="pc-badge">Tutor</span>
          <span className="pc-badge">Administrador</span>
        </div>
        <p className="pc-help" style={{ marginTop: 20 }}>
          En acceso real, el perfil depende de la cuenta autenticada. La demostración usa datos ficticios.
        </p>
      </aside>
    </div>
  );
}
