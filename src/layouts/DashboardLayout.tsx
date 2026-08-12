import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useCollection } from '../context/CollectionContext';
import { useTheme } from '../context/ThemeContext';
import { MenuIcon, MoonIcon, PackageIcon, SunIcon, CloseIcon } from '../components/common/Icons';

const NAV_ITEMS = [
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/community', label: 'Community' },
  { to: '/collection', label: 'My Collection' },
];

export function DashboardLayout() {
  const { theme, toggleTheme } = useTheme();
  const { collections } = useCollection();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = collections.owned.length + collections.wishlist.length + collections.selling.length;

  const closeMenu = () => setMenuOpen(false);
  const isDark = theme === 'dark';

  return (
    <div className="shell">
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink to="/marketplace" className="brand" aria-label="Collector's Hub home">
            <span className="brand__mark" aria-hidden>
              <PackageIcon size={20} />
            </span>
            <span className="brand__name">Collector's Hub</span>
          </NavLink>

          <nav className="site-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
                {item.to === '/collection' && totalItems > 0 && (
                  <span className="site-nav__badge">{totalItems}</span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
            <button
              type="button"
              className="icon-btn site-header__menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="site-nav site-nav--mobile" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}
                onClick={closeMenu}
              >
                {item.label}
                {item.to === '/collection' && totalItems > 0 && (
                  <span className="site-nav__badge">{totalItems}</span>
                )}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="site-main" key={location.pathname}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>Collector's Hub — a demo marketplace, community, and collection manager.</p>
        <p className="site-footer__note">Built with React, TypeScript &amp; React Router.</p>
      </footer>
    </div>
  );
}