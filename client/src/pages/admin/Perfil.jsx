import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function AdminPerfil() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.WELCOME, { replace: true });
  };

  return (
    <div className="pc-stack">
      <PageHeader title="Perfil" subtitle="Preferencias, notificaciones y seguridad" />

      <section className="pc-panel">
        <h3 className="pc-section-title">Cuenta</h3>
        <div className="pc-form-grid">
          <div className="pc-field">
            <span className="pc-label">Nombre</span>
            <p className="pc-value">{user?.nombre || 'Administrador'}</p>
          </div>
          <div className="pc-field">
            <span className="pc-label">Correo</span>
            <p className="pc-value">{user?.correo || '—'}</p>
          </div>
          <div className="pc-field">
            <span className="pc-label">Rol</span>
            <span className="pc-badge">Administrador</span>
          </div>
        </div>
      </section>

      <section className="pc-panel">
        <h3 className="pc-section-title">Preferencias</h3>
        <div className="pc-list">
          <div className="pc-list-item">
            <span>Idioma</span>
            <span className="pc-help">Español</span>
          </div>
          <div className="pc-list-item">
            <span>Notificaciones</span>
            <span className="pc-badge pc-badge-success">Activas</span>
          </div>
          <div className="pc-list-item">
            <span>Privacidad</span>
            <span className="pc-help">Sin acceso a expedientes</span>
          </div>
        </div>
      </section>

      <div className="pc-actions">
        <button type="button" className="pc-btn pc-btn-danger" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
