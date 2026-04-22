import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';

const NAV_ITEMS = ['about', 'skills', 'projects', 'certificates', 'contact'];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__logo">
        TN_DEV<span className="header__logo-dot">.</span>
      </div>

      <button
        className="header__toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav className={`header__nav${mobileOpen ? ' header__nav--open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item}
            href={`#${item}`}
            className="header__link"
            onClick={handleNavClick}
          >
            {item}
          </a>
        ))}

        <a
          href="/resume.pdf"
          className="btn btn-secondary header__resume"
        >
          <Download size={12} />
          resume
        </a>
      </nav>
    </header>
  );
};

export default Header;
