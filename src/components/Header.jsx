import React, { useState, useEffect, useRef } from 'react';
import { Download, Menu, X } from 'lucide-react';
import SignatureLogo from './SignatureLogo';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeNotice, setResumeNotice] = useState('');
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 48);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const showNotice = (message) => {
    setResumeNotice(message);
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setResumeNotice(''), 4200);
  };

  const handleResumeClick = async (event) => {
    event.preventDefault();
    setMobileOpen(false);
    const resumeUrl = PORTFOLIO_CONFIG.identity.resumePath;

    try {
      const res = await fetch(resumeUrl, { method: 'HEAD' });
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (res.ok && contentType.includes('pdf')) {
        window.open(resumeUrl, '_blank', 'noopener,noreferrer');
        return;
      }
    } catch {
      // Fall through to friendly notice
    }

    showNotice('Resume PDF coming soon — feel free to reach out via the Contact section below!');
  };

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <div className="site-header__inner">
          <a
            href="#top"
            className="site-header__brand"
            aria-label={`${PORTFOLIO_CONFIG.identity.name} — Back to top`}
            onClick={handleNavClick}
          >
            <SignatureLogo />
          </a>

          <button
            type="button"
            className="site-header__toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav
            className={`site-header__nav${mobileOpen ? ' site-header__nav--open' : ''}`}
            aria-label="Primary navigation"
          >
            {PORTFOLIO_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="site-header__link"
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}

            <a
              href={PORTFOLIO_CONFIG.identity.resumePath}
              onClick={handleResumeClick}
              className="site-header__resume"
            >
              <Download size={14} />
              <span>Resume</span>
            </a>
          </nav>
        </div>
      </header>

      {resumeNotice && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span>{resumeNotice}</span>
          <button
            type="button"
            className="toast-banner__close"
            onClick={() => setResumeNotice('')}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
};

export default Header;
