import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'timeline', label: 'LinkedIn' },
  { id: 'systems', label: 'Systems' },
  { id: 'skills', label: 'Skills' },
  { id: 'certs', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];

export const DynamicGlassIsland: React.FC<Props> = ({ activeSection, setActiveSection }) => {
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
              className="nav-link-item"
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
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    borderRadius: '9999px',
                    zIndex: -1,
                    boxShadow: '0 4px 12px rgba(148, 163, 184, 0.1)'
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
    </nav>
  );
};
