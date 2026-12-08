import { NavLink } from 'react-router-dom';
import { getMobileNav } from './navConfig';

function NavItem({ to, end, icon, label }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `pc-nav-item${isActive ? ' active' : ''}`}
      aria-label={label}
    >
      <span className="pc-nav-icon" aria-hidden="true">
        <img src={icon} alt="" />
      </span>
      <span>{label}</span>
    </NavLink>
  );
}

export default function MobileNavigation({ user }) {
  const items = getMobileNav(user?.role);
  if (!items.length) return null;

  return (
    <nav className="pc-bottom-nav" aria-label="Navegación principal">
      {items.map((item) => (
        <NavItem key={item.to} {...item} />
      ))}
    </nav>
  );
}
