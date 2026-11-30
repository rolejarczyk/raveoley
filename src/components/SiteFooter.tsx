import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RaveoleyLockup, RaveoleyMark } from './BrandMark';
import { site } from '../data/raveoley';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="/" onClick={(e) => handleLink(e, '/')} aria-label="Raveoley home">
              <RaveoleyLockup />
            </a>
            <p className="footer-tagline">
              Heavy main. Flamethrower specialist in THE FINALS. Every cashout contested under pressure.
            </p>
          </div>

          <div className="footer-links-col">
            <div>
              <span className="footer-col-title">EXPLORE</span>
              <ul>
                <li>
                  <a href="/" onClick={(e) => handleLink(e, '/')}>
                    Home
                  </a>
                </li>
                <li>
                  <a href="/clips" onClick={(e) => handleLink(e, '/clips')}>
                    Clips &amp; Highlights
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => handleLink(e, '/about')}>
                    The Legend
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleLink(e, '/contact')}>
                    Squad Up
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="footer-col-title">DIRECT</span>
              <ul>
                <li>
                  <a href={site.clipsUrl} target="_blank" rel="noreferrer">
                    Medal.tv/u/raveoley <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a href="/#squad-up" onClick={(e) => handleLink(e, '/#squad-up')}>
                    Send Squad Brief <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="mono-note">{site.disclaimer}</span>
          <span className="mono-note">raveoley.com</span>
        </div>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        <RaveoleyMark variant="watermark" size={340} />
      </div>
    </footer>
  );
}
