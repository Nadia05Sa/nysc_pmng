import { NavLink } from 'react-router-dom';
import { CLINIC_NAME, getWebNav } from './navConfig';

const ROLE_LABEL = {
  TUTOR: 'Tutor',
  PEDIATRA: 'Pediatra',
  ADMIN: 'Administrador',
  ADMINISTRADOR: 'Administrador',
};

function SideItem({ to, end, icon, label }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `pc-side-item${isActive ? ' active' : ''}`}
    >
      <span className="pc-nav-icon" aria-hidden="true">
        <img src={icon} alt="" />
      </span>
      <span>{label}</span>
    </NavLink>
  );
}

export default function Sidebar({ user }) {
  const items = getWebNav(user?.role);
  if (!items.length) return null;

  return (
    <aside className="pc-sidebar" aria-label="Navegación web">
      <div className="pc-sidebar-brand">
        <p className="pc-brand">PediControl</p>
        <p className="pc-help">{CLINIC_NAME}</p>
      </div>

      <nav className="pc-sidebar-nav">
        {items.map((item) => (
          <SideItem key={item.to} {...item} />
        ))}
      </nav>

      <div className="pc-sidebar-foot">
        <p className="pc-sidebar-user">{user?.nombre || 'Usuario'}</p>
        <p className="pc-help">
          {ROLE_LABEL[user?.role] || user?.role} · Datos ficticios
        </p>
      </div>
    </aside>
  );
}
