import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { RaveoleyLockup, RaveoleyMark } from './BrandMark';
import { FlameButton } from './FlameButton';
import { RoutePath, site } from '../data/raveoley';

interface SiteHeaderProps {
  currentPath: RoutePath;
  onNavigate: (path: string) => void;
}

const navLinks: Array<{ label: string; href: RoutePath }> = [
  { label: 'Clips', href: '/clips' },
  { label: 'The Legend', href: '/about' },
  { label: 'Squad Up', href: '/contact' },
];

export function SiteHeader({ currentPath, onNavigate }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className={`site-header ${scrolled || menuOpen ? 'site-header--scrolled' : ''}`}>
      <div className="site-header-inner">
        <a
          href="/"
          className="header-brand"
          aria-label="Raveoley home"
          onClick={(e) => handleNavClick(e, '/')}
        >
          <RaveoleyLockup />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${currentPath === item.href ? 'nav-link--active' : ''}`}
              aria-current={currentPath === item.href ? 'page' : undefined}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <FlameButton
            href={site.clipsUrl}
            target="_blank"
            rel="noreferrer"
            variant="torch"
            size="sm"
            className="header-flame-cta"
            aria-label="Watch Raveoley on Medal"
          >
            <RaveoleyMark variant="mono" size={14} />
            <span className="header-cta-label">Watch on Medal</span>
            <ArrowUpRight size={14} className="btn-arrow" />
          </FlameButton>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer" role="dialog" aria-label="Mobile menu">
          <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
            <a
              href="/"
              className={`mobile-nav-link ${currentPath === '/' ? 'mobile-nav-link--active' : ''}`}
              onClick={(e) => handleNavClick(e, '/')}
            >
              Home
            </a>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`mobile-nav-link ${currentPath === item.href ? 'mobile-nav-link--active' : ''}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-cta">
            <FlameButton
              href={site.clipsUrl}
              target="_blank"
              rel="noreferrer"
              variant="torch"
              fullWidth
            >
              <RaveoleyMark variant="mono" size={14} />
              <span>Watch on Medal</span>
              <ArrowUpRight size={15} className="btn-arrow" />
            </FlameButton>
          </div>
        </div>
      )}
    </header>
  );
}
