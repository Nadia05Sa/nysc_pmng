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
    <div className={`pc-empty pc-panel ${className}`.trim()}>
      <div className="pc-empty__icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="pc-section-title">{title}</h3>
      <p className="pc-subtitle">{message}</p>
      {action && actionLabel && (
        <div className="pc-empty__actions">
          <Button variant="primary" onClick={action}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
