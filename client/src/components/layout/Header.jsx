import { useLocation, useNavigate } from 'react-router-dom';
import { CLINIC_NAME } from './navConfig';

const ROLE_LABEL = {
  TUTOR: 'Tutor',
  PEDIATRA: 'Pediatra',
  ADMIN: 'Administrador',
  ADMINISTRADOR: 'Administrador',
};

function sectionTitle(pathname) {
  if (pathname.includes('/pacientes')) return 'Pacientes';
  if (pathname.includes('/consultas')) return 'Consultas';
  if (pathname.includes('/crecimiento')) return 'Crecimiento';
  if (pathname.includes('/vacunas') || pathname.includes('/vacunacion')) return 'Vacunas';
  if (pathname.includes('/agenda') || pathname.includes('/citas')) return 'Citas';
  if (pathname.includes('/menores')) return 'Mis hijos';
  if (pathname.includes('/seguimiento')) return 'Seguimiento';
  if (pathname.includes('/usuarios')) return 'Usuarios';
  if (pathname.includes('/consultorios') || pathname.includes('/pediatras')) return 'Consultorios';
  if (pathname.includes('/verificaciones')) return 'Verificaciones';
  if (pathname.includes('/incidencias') || pathname.includes('/auditoria')) return 'Incidencias';
  if (pathname.includes('/perfil')) return 'Perfil';
  if (pathname.endsWith('/pediatra') || pathname === '/pediatra') return 'Tu día, en perspectiva';
  if (pathname.endsWith('/tutor') || pathname === '/tutor') return 'Inicio';
  if (pathname.endsWith('/admin') || pathname === '/admin') return 'Vista general';
  return 'PediControl';
}

export default function Header({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const section = sectionTitle(location.pathname);

  const handleLogout = async () => {
    if (onLogout) await onLogout();
    navigate('/bienvenida', { replace: true });
  };

  return (
    <header className="pc-header">
      <div className="pc-header-brand">
        <h1 className="pc-brand">PediControl</h1>
        <p className="pc-help">
          {user?.nombre || user?.correo || 'Sesión activa'}
        </p>
      </div>

      <p className="pc-breadcrumb pc-desktop-only">
        {CLINIC_NAME} / {section}
      </p>

      <div className="pc-header-actions">
        <span className="pc-role-chip">{ROLE_LABEL[user?.role] || user?.role || 'Usuario'}</span>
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
