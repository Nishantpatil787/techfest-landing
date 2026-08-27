import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#events', label: 'Events', num: '01' },
  { href: '#why', label: 'Why Techfest', num: '02' },
  { href: '#experience', label: 'Experience', num: '03' },
  { href: '#campus', label: 'Campus', num: '04' },
  { href: '#contact', label: 'Contact', num: '05' },
];

export default function Nav({ isScrolled }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <header className={`nav ${isScrolled ? 'is-scrolled' : ''}`}>
        <a href="#top" className="nav__mark" aria-label="Techfest home">
          TECHFEST<span>.</span>
          <small>IIT&nbsp;BOMBAY</small>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-primary nav__cta">
          Register
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div
        id="mobile-menu"
        className={`nav__mobile ${isOpen ? 'is-open' : ''}`}
        inert={!isOpen}
      >
        <nav className="nav__mobile-links" aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
              <span>{link.num}</span>
            </a>
          ))}
        </nav>
        <div className="nav__mobile-foot">
          <span>TECHFEST // 2026</span>
          <span>MUMBAI, INDIA</span>
        </div>
      </div>
    </>
  );
}
