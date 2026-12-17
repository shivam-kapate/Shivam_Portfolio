import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

interface Props {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'timeline', label: 'LinkedIn' },
  { id: 'projects', label: 'Projects' },
  { id: 'certs', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];

export const DynamicGlassIsland: React.FC<Props> = ({
  activeSection,
  setActiveSection,
  theme,
  toggleTheme,
}) => {
  return (
    <nav className="glass-island-nav">
      <a
        href="#home"
        className="brand-logo"
        aria-label="Shivam Kapate home"
        onClick={(e) => {
          e.preventDefault();
          setActiveSection('home');
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="brand-logo-mark">SK</span>
        <span className="brand-logo-shine" aria-hidden="true" />
      </a>
      <div className="nav-links">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveSection(item.id);
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`nav-link-item ${isActive ? 'is-active-link' : ''}`}
              style={{ position: 'relative', zIndex: 1 }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'var(--nav-active-pill-bg, rgba(255, 255, 255, 0.85))',
                    borderRadius: '9999px',
                    zIndex: -1,
                    boxShadow: 'var(--nav-active-pill-shadow, 0 4px 12px rgba(148, 163, 184, 0.1))'
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 2, fontWeight: isActive ? 600 : 500 }}>
                {item.label}
              </span>
            </a>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="theme-toggle-btn"
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {theme === 'dark' ? (
            <motion.span
              key="sun"
              className="theme-toggle-icon"
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              <Sun size={16} />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              className="theme-toggle-icon"
              initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              <Moon size={16} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </nav>
  );
};
