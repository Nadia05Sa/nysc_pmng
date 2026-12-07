import { NavLink } from 'react-router-dom';
import { getPrimaryNav, getSecondaryNav } from './navConfig';

function SideItem({ to, end, icon, label }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `pc-side-item${isActive ? ' active' : ''}`}
    >
      <span className="pc-nav-icon" aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

export default function Sidebar({ user }) {
  const role = user?.role;
  const primary = getPrimaryNav(role);
  const secondary = getSecondaryNav(role);

  if (!primary.length) return null;

  return (
    <aside className="pc-sidebar" aria-label="Navegación web">
      <div className="pc-sidebar-brand">
        <p className="pc-brand">PediControl</p>
        <p className="pc-help" style={{ margin: '4px 0 0' }}>
          {user?.nombre || user?.correo || 'Sesión activa'}
        </p>
      </div>

      <nav className="pc-sidebar-nav">
        <p className="pc-sidebar-label">Principal</p>
        {primary.map((item) => (
          <SideItem key={item.to} {...item} />
        ))}

        {secondary.length > 0 && (
          <>
            <p className="pc-sidebar-label" style={{ marginTop: 18 }}>Más opciones</p>
            {secondary.map((item) => (
              <SideItem key={item.to} {...item} />
            ))}
          </>
        )}
      </nav>

      <div className="pc-sidebar-foot">
        <p className="pc-help" style={{ margin: 0 }}>
          Vista web · mismos permisos que la app móvil
        </p>
      </div>
    </aside>
  );
}
