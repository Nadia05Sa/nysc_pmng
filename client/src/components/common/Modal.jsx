export default function Modal({ isOpen, onClose, title, children, footer, size = 'md', ...rest }) {
  if (!isOpen) return null;

  const sizes = { sm: 'modal-sm', md: 'modal-md', lg: 'modal-lg', xl: 'modal-xl' };

  return (
    <div className="modal fade show d-block" role="dialog" style={{ display: 'block' }} {...rest}>
      <div className={`modal-dialog ${sizes[size]} modal-dialog-centered`}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Cerrar"
              onClick={onClose}
            />
          </div>
          <div className="modal-body">{children}</div>
          {footer && <div className="modal-footer">{footer}</div>}
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </div>
  );
}
