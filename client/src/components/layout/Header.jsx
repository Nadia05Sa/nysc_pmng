import { useNavigate } from 'react-router-dom';

const ROLE_LABEL = {
  TUTOR: 'Tutor',
  PEDIATRA: 'Pediatra',
  ADMIN: 'Administrador',
  ADMINISTRADOR: 'Administrador',
};

export default function Header({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (onLogout) await onLogout();
    navigate('/bienvenida', { replace: true });
  };

  return (
    <header className="pc-header">
      <div className="pc-header-brand">
        <h1 className="pc-brand">PediControl</h1>
        <p className="pc-help mb-0" style={{ marginTop: 2 }}>
          {user?.nombre || user?.correo || 'Sesión activa'}
        </p>
      </div>
      <div className="pc-header-actions">
        <span className="pc-role-chip">{ROLE_LABEL[user?.role] || user?.role || 'Usuario'}</span>
        <span className="pc-help pc-desktop-only">
          Vista adaptada a escritorio · datos según tu cuenta
        </span>
        <button
          type="button"
          className="pc-btn pc-btn-outline pc-btn-compact"
          onClick={handleLogout}
          aria-label="Cerrar sesión"
        >
          Salir
        </button>
      </div>
    </header>
  );
}
