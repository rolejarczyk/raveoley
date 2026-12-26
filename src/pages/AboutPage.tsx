import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
                alt="Portrait of Raveoley with his silver mullet, amber visor, and yellow tactical rig surrounded by flames"
                width={1080}
                height={1350}
                decoding="async"
              />
            </picture>
            <div className="reel-scrim" aria-hidden="true" />
            <span className="portrait-caption">
              <RaveoleyMark variant="color" size={14} />
              <span>THE MULLET // THE VISOR // THE FLAMETHROWER</span>
            </span>
          </div>
        </div>

        <div className="about-copy-col">
          <p className="eyebrow">THE LEGEND</p>
          <h1>
            Yellow suit.
            <br />
            Gold visor.
            <br />
            <span className="flame-word">Zero chill.</span>
          </h1>
          <p className="page-lead">
            Raveoley is a dedicated Heavy flamethrower player in THE FINALS—known for stepping straight into contested cashout vaults when every other build backs away.
          </p>
          <p className="about-body">
            While other squads play passive rooftop angles, the Heavy flamethrower rig is built for maximum close-range disruption: sealing stairs, burning through smoke, and holding the box until the timer runs dry.
          </p>

          <div className="mascot-strip">
            <picture>
              <source srcSet="/images/mascot.avif" type="image/avif" />
              <img
                src="/images/mascot.webp"
                alt="Raveoley mascot illustration holding a flamethrower"
                width={84}
                height={84}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div>
              <span className="footer-col-title">SIGNATURE MASCOT</span>
              <p>
                The yellow Raveoley flame-stick—carried from community stickers straight into the arena rig.
              </p>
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
