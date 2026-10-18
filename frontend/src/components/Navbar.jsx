import React, { useState } from 'react';
import { Menu, X, Send, Sun, Moon, Leaf } from 'lucide-react';

const links = [
  ['Home', '#home'], ['About', '#about'], ['Projects', '#projects'],
  ['Skills', '#skills'], ['Experience', '#experience'], ['Contact', '#contact']
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  React.useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  return (
    <header className="navbar glass-panel">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Chahat home">
        <span className="brand-mark"><Leaf size={22} fill="currentColor" /></span>
        <span>CHAHAT</span>
      </a>
      <nav className={`nav-links ${open ? 'nav-links-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href], i) => <a key={label} className={i === 0 ? 'nav-link active' : 'nav-link'} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="theme-toggle" type="button" onClick={() => setDark(v => !v)} aria-label="Toggle theme">{dark ? <Moon size={17} /> : <Sun size={17} />}<span className="toggle-dot" /></button>
        <a className="btn-primary nav-connect" href="#contact">Let's Connect <Send size={15} /></a>
        <button className="mobile-menu-toggle" type="button" onClick={() => setOpen(v => !v)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
