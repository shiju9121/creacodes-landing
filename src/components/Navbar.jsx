import { useState } from 'react';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#works', label: 'Works' },
  { href: '#faq', label: 'FAQ' },
  { href: '#blog', label: 'Blog' },
];

export default function Navbar({ onOpenBooking }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Creacodes Innovation home">
          <img
            src="/pictures/image%204.png"
            alt="Creacodes Innovation"
            className="brand-logo"
          />
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn-primary" onClick={onOpenBooking}>
            Book a Call
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setMenuOpen(false);
            onOpenBooking();
          }}
        >
          Book a Call
        </button>
      </div>
    </header>
  );
}