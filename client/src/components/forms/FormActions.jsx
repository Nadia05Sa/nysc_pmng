export default function FormActions({
  primary = 'Guardar',
  secondary = 'Cancelar',
  onSecondary,
  loading = false,
  sticky = true,
  className = '',
}) {
  return (
    <div className={`${sticky ? 'pc-sticky-actions' : ''} ${className}`.trim()}>
      <div className="pc-actions">
        <button type="submit" className="pc-btn pc-btn-primary pc-btn-block" disabled={loading}>
          {loading ? 'Guardando…' : primary}
        </button>
        {secondary && (
          <button
            type="button"
            className="pc-btn pc-btn-outline pc-btn-block"
            onClick={onSecondary}
            disabled={loading}
          >
            {secondary}
          </button>
        )}
      </div>
    </div>
  );
}
