
import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  Send,
  Sun,
  Moon,
  Leaf,
} from 'lucide-react';

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Research & Certifications', '#certificates'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    return document.documentElement.dataset.theme === 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const toggleTheme = () => {
    setDark((current) => !current);
  };

  return (
    <header className="navbar glass-panel">
      <a
        className="brand"
        href="#home"
        onClick={closeMenu}
        aria-label="Chahat home"
      >
        <span className="brand-mark">
          <Leaf size={22} fill="currentColor" aria-hidden="true" />
        </span>
        <span>CHAHAT</span>
      </a>

      <nav
        id="main-navigation"
        className={`nav-links ${open ? 'nav-links-open' : ''}`}
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a
            key={label}
            className={`nav-link${label === 'Home' ? ' active' : ''}`}
            href={href}
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={dark}
        >
          {dark ? (
            <Moon size={17} aria-hidden="true" />
          ) : (
            <Sun size={17} aria-hidden="true" />
          )}
          <span className="toggle-dot" />
        </button>

        <a
          className="btn-primary nav-connect"
          href="#contact"
          onClick={closeMenu}
        >
          Let's Connect
          <Send size={15} aria-hidden="true" />
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="main-navigation"
          aria-expanded={open}
        >
          {open ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
