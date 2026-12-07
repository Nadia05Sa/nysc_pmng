export default function ConfirmDialog({ isOpen, onConfirm, onCancel, title = '¿Confirmar acción?', message, confirmLabel = 'Aceptar', cancelLabel = 'Cancelar', variant = 'danger', ...rest }) {
  if (!isOpen) return null;

  return (
    <div className="modal fade show d-block" role="dialog" style={{ display: 'block' }} {...rest}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" aria-label="Cerrar" onClick={onCancel} />
          </div>
          <div className="modal-body">{message}</div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
              {cancelLabel}
            </button>
            <button type="button" className={`btn btn-${variant}`} onClick={onConfirm}>
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </div>
  );
}
