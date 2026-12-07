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
      <span aria-hidden="true" style={{ fontWeight: 700, minWidth: 18 }}>
        {ICONS[variant] || ICONS.info}
      </span>
      <div style={{ flex: 1 }}>
        <strong style={{ display: 'block', marginBottom: 2, fontSize: 13 }}>
          {title || LABELS[variant] || LABELS.info}
        </strong>
        <div style={{ fontSize: 14 }}>{message}</div>
      </div>
      {dismissible && (
        <button
          type="button"
          className="pc-btn pc-btn-outline"
          style={{ minHeight: 36, padding: '4px 10px', fontSize: 12 }}
          onClick={onDismiss}
          aria-label="Cerrar aviso"
        >
          Cerrar
        </button>
      )}
    </div>
  );
}
