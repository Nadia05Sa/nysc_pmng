import OfflineBanner from '../common/OfflineBanner';

const BENEFITS = [
  {
    text: 'Agenda tus citas fácilmente',
    icon: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
        <path d="M3.5 9.5h17M8 3v4M16 3v4M8 13h2M14 13h2M8 16.5h2" />
      </>
    ),
  },
  {
    text: 'Gestiona la salud de tu hijo con confianza',
    icon: (
      <>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z" />
        <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
      </>
    ),
  },
  {
    text: 'Da seguimiento a su desarrollo',
    icon: <path d="M4 20h16M7 16.5v-4M11 16.5V9M15 16.5v-6M19 16.5V6" />,
  },
];

export default function AuthLayout({ children, panelTitle, panelText }) {
  return (
    <div className="pc-app pc-auth-shell">
      <aside className="pc-auth-panel" aria-label="Identidad PediControl">
        <div className="pc-auth-waves" aria-hidden="true">
          <svg viewBox="0 0 600 320" preserveAspectRatio="none">
            <path
              d="M0 150C120 90 230 210 360 150C470 100 540 60 600 90V320H0Z"
              fill="rgba(155, 130, 182, 0.22)"
            />
            <path
              d="M0 230C140 170 260 270 400 220C490 188 560 170 600 190V320H0Z"
              fill="rgba(124, 92, 168, 0.32)"
            />
          </svg>
        </div>

        <div className="pc-auth-brand">
          <img className="pc-auth-brand__logo" src="/assets/auth-logo.png" alt="" width="56" height="60" />
          <div>
            <p className="pc-brand">
              Pedi<span>Control</span>
            </p>
            <p className="pc-auth-brand__tagline">Salud infantil, siempre en buenas manos.</p>
          </div>
        </div>

        <span className="pc-auth-divider" aria-hidden="true" />

        <div className="pc-auth-panel__copy">
          {typeof panelTitle === 'string' ? (
            <h2>{panelTitle}</h2>
          ) : (
            panelTitle || (
              <h2>
                Más claridad.
                <br />
                Más cerca de
                <br />
                <span className="pc-auth-accent">su crecimiento.</span>
              </h2>
            )
          )}
          <p className="pc-auth-panel__lead">
            {panelText || 'Un espacio seguro para consulta, seguimiento y cuidado pediátrico.'}
          </p>
        </div>

        <div className="pc-auth-panel__bottom">
          <ul className="pc-auth-benefits">
            {BENEFITS.map((benefit) => (
              <li key={benefit.text}>
                <span className="pc-auth-benefits__icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {benefit.icon}
                  </svg>
                </span>
                {benefit.text}
              </li>
            ))}
          </ul>

          <div className="pc-auth-illustration" aria-hidden="true">
            <img src="/assets/auth-bear.png" alt="" width="226" height="304" />
          </div>
        </div>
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
