import { NavLink } from 'react-router-dom';
import { appConfig } from '../../config';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/projects', label: 'Projects' },
  { to: '/profile', label: 'Profile' },
  { to: '/admin', label: 'Admin' },
];

export function Sidebar(): JSX.Element {
  return (
    <aside className="sidebar" aria-label="Sidebar">
      <div className="sidebar__brand">
        <div className="brand-mark">{appConfig.logoText.slice(0, 1)}</div>
        <div>
          <strong>{appConfig.name}</strong>
          <p>{appConfig.description}</p>
        </div>
      </div>
      <nav className="sidebar__nav" aria-label="Main navigation">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
