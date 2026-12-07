import Button from './Button';

export default function EmptyState({
  title = 'Sin resultados',
  message = 'No hay información para mostrar.',
  action,
  actionLabel,
  icon = '◌',
  className = '',
}) {
  return (
    <div className={`pc-empty pc-card ${className}`.trim()}>
      <div aria-hidden="true" style={{ fontSize: 36, marginBottom: 8, color: 'var(--pc-primary)' }}>
        {icon}
      </div>
      <h3 className="pc-section-title">{title}</h3>
      <p className="pc-subtitle" style={{ marginBottom: action ? 16 : 0 }}>{message}</p>
      {action && actionLabel && (
        <Button variant="primary" onClick={action}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
