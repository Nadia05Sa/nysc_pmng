import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../types';

export default function AccesoDenegado() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const goHome = () => {
    const role = user?.role;
    if (role === 'PEDIATRA') navigate(ROUTES.PEDIATRA_HOME, { replace: true });
    else if (role === 'ADMIN' || role === 'ADMINISTRADOR') navigate(ROUTES.ADMIN_HOME, { replace: true });
    else if (role === 'TUTOR') navigate(ROUTES.TUTOR_HOME, { replace: true });
    else navigate(ROUTES.WELCOME, { replace: true });
  };

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.WELCOME, { replace: true });
  };

  return (
    <div className="pc-app">
      <div className="pc-auth">
        <div className="pc-alert pc-alert-warning" role="alert">
          <span aria-hidden="true">⚠</span>
          <div>
            <strong style={{ display: 'block', marginBottom: 4 }}>Acceso no autorizado</strong>
            <div>No tienes permisos para esta sección. El acceso depende de tu cuenta autenticada.</div>
          </div>
        </div>
        <div className="pc-card">
          <h1 className="pc-section-title">¿Qué deseas hacer?</h1>
          <div className="pc-actions">
            <button type="button" className="pc-btn pc-btn-primary pc-btn-block" onClick={goHome}>
              Ir a mi inicio
            </button>
            <button type="button" className="pc-btn pc-btn-outline pc-btn-block" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
