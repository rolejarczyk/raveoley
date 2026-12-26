import React from 'react';
import { Mascot } from '../components/Mascot';
import { ArrowUpRight, Download } from 'lucide-react';
import { RaveoleyMark } from '../components/BrandMark';
import { FlameButton } from '../components/FlameButton';
import { playstylePillars, site } from '../data/raveoley';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-shell">
      <section className="about-grid">
        <div className="about-media">
          <div className="about-portrait-frame">
            <picture>
              <source srcSet="/images/portrait.avif" type="image/avif" />
              <img
                src="/images/portrait.webp"
                alt="Portrait of Raveoley with his silver mullet, yellow headband, and yellow tactical rig surrounded by flames"
                width={1080}
                height={1350}
                decoding="async"
              />
            </picture>
            <div className="reel-scrim" aria-hidden="true" />
            <span className="portrait-caption">
              <RaveoleyMark variant="color" size={14} />
              <span>THE MULLET // THE HEADBAND // THE FLAMETHROWER</span>
            </span>
          </div>
        </div>

        <div className="about-copy-col">
          <p className="eyebrow">THE LEGEND</p>
          <h1>
            Yellow headband.
            <br />
            Silver mullet.
            <br />
            <span className="flame-word">Zero chill.</span>
          </h1>
          <p className="page-lead">
            Raveoley mains Heavy in THE FINALS. He takes the stairs, clears the room, and holds the cashout until the buzzer.
          </p>
          <div className="mascot-strip">
            <Mascot />
            <div>
              <span className="footer-col-title">POCKET HEAVY</span>
              <p>Same temper. Smaller hitbox.</p>
              <a className="text-action" href="/images/mascot.webp" download="raveoley-mascot.webp">
                Get the sticker <Download size={15} />
              </a>
            </div>
          </div>

          <div className="page-hero-actions">
            <FlameButton
              href={site.clipsUrl}
              target="_blank"
              rel="noreferrer"
              variant="smoke"
            >
              <RaveoleyMark variant="mono" size={16} />
              <span>Watch on Medal</span>
              <ArrowUpRight size={16} className="btn-arrow" />
            </FlameButton>
            <a
              href="/contact"
              className="text-action"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
            >
              <span>Squad up</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="about-pillars-section" aria-label="Loadout principles">
        <div className="about-pillars-grid">
          {playstylePillars.map((pillar) => (
            <article key={pillar.index} className="pillar-col pillar-col--static">
              <div className="pillar-rule" aria-hidden="true" />
              <div className="pillar-meta">
                <span>{pillar.index}</span>
                <span>{pillar.label}</span>
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
