import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import type { Theme } from '../../hooks/useTheme';
import { ProfileAvatar } from '../ui/ProfileAvatar';
import { ThemeToggle } from '../ui/ThemeToggle';
import './Navbar.css';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const isNavItemActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="site-brand" aria-label={`${PROFILE.shortName} — Home`}>
          <ProfileAvatar size="sm" alt={`${PROFILE.shortName} profile photo`} />
          <span className="site-brand__text">
            <span className="site-brand__name">{PROFILE.shortName}</span>
            <span className="site-brand__role">UTeM · Software Dev</span>
          </span>
        </NavLink>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={`desktop-nav__link type-nav${active ? ' desktop-nav__link--active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer${mobileOpen ? ' mobile-drawer--open' : ''}`}
        hidden={!mobileOpen}
      >
        <nav className="container" aria-label="Mobile navigation">
          <ul className="mobile-drawer__list">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.path);
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={`mobile-drawer__link${active ? ' mobile-drawer__link--active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span>{item.label}</span>
                    {active && <span className="type-label">Current</span>}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};
