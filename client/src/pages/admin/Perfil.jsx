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
    <div>
      <PageHeader title="Perfil" subtitle="Preferencias, notificaciones y seguridad" />

      <div className="pc-card pc-profile-card" style={{ marginBottom: 12 }}>
        <p className="pc-help" style={{ marginBottom: 4 }}>Cuenta</p>
        <strong>{user?.nombre || 'Administrador'}</strong>
        <div className="pc-help" style={{ marginTop: 6 }}>{user?.correo}</div>
        <div style={{ marginTop: 10 }}>
          <span className="pc-badge">Administrador</span>
        </div>
      </div>

      <div className="pc-list">
        <div className="pc-list-item"><span>Preferencias de idioma</span><span className="pc-help">Español</span></div>
        <div className="pc-list-item"><span>Notificaciones</span><span className="pc-badge">Activas</span></div>
        <div className="pc-list-item"><span>Privacidad</span><span className="pc-help">Sin acceso a expedientes</span></div>
      </div>

      <div className="pc-actions">
        <button type="button" className="pc-btn pc-btn-danger pc-btn-block" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
