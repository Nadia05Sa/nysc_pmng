import OfflineBanner from '../common/OfflineBanner';

export default function AuthLayout({ children, panelTitle, panelText }) {
  return (
    <div className="pc-app pc-auth-shell">
      <aside className="pc-auth-panel" aria-label="Identidad PediControl">
        <p className="pc-brand">PediControl</p>
        <p className="pc-eyebrow">Gestión pediátrica profesional</p>
        <div className="pc-auth-panel__spacer" aria-hidden="true" />
        {typeof panelTitle === 'string' ? (
          <h2>{panelTitle}</h2>
        ) : (
          panelTitle || (
            <h2>
              Más claridad.
              <br />
              Más cerca de
              <br />
              su crecimiento.
            </h2>
          )
        )}
        <p className="pc-auth-panel__lead">
          {panelText || 'Un espacio seguro para conectar a especialistas, familias y consultorios.'}
        </p>
        <p className="pc-auth-panel__meta">Clínica Armonía · Datos ficticios</p>
      </aside>
      <div className="pc-auth">
        <div className="pc-auth-inner">
          <OfflineBanner />
          {children}
        </div>
      </div>
    </div>
  );
}
