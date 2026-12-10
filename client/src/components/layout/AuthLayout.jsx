import OfflineBanner from '../common/OfflineBanner';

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
          <img className="pc-auth-brand__logo" src="/assets/auth-logo.png" alt="PediControl" width="56" height="60" />
        </div>

        {(panelTitle || panelText) && (
          <div className="pc-auth-panel__copy">
            {typeof panelTitle === 'string' ? <h2>{panelTitle}</h2> : panelTitle}
            {panelText && <p className="pc-auth-panel__lead">{panelText}</p>}
          </div>
        )}

        <div className="pc-auth-panel__bottom">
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
