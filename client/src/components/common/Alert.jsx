const ICONS = {
  info: 'ℹ',
  success: '✓',
  danger: '!',
  warning: '⚠',
};

const LABELS = {
  info: 'Información',
  success: 'Correcto',
  danger: 'Error',
  warning: 'Advertencia',
};

export default function Alert({
  message,
  variant = 'info',
  dismissible = true,
  onDismiss,
  className = '',
  title,
}) {
  if (!message) return null;

  return (
    <div
      className={`pc-alert pc-alert-${variant} ${className}`.trim()}
      role={variant === 'danger' || variant === 'warning' ? 'alert' : 'status'}
    >
      <span className="pc-alert__icon" aria-hidden="true">
        {ICONS[variant] || ICONS.info}
      </span>
      <div className="pc-alert__body">
        <strong className="pc-alert__title">
          {title || LABELS[variant] || LABELS.info}
        </strong>
        <div className="pc-alert__message">{message}</div>
      </div>
      {dismissible && (
        <button
          type="button"
          className="pc-btn pc-btn-outline pc-btn-compact"
          onClick={onDismiss}
          aria-label="Cerrar aviso"
        >
          Cerrar
        </button>
      )}
    </div>
  );
}
