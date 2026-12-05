import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { Theme } from '../../hooks/useTheme';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  theme: Theme;
  onToggleTheme: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ theme, onToggleTheme, children }) => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <main id="main-content" className="page-main" tabIndex={-1}>
        <div className="container">{children}</div>
      </main>
      <Footer />
    </div>
  );
};
