import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RaveoleyMark } from '../components/BrandMark';
import { FlameButton } from '../components/FlameButton';
import { highlights, site } from '../data/raveoley';

interface ClipsPageProps {
  onNavigate: (path: string) => void;
  hash?: string;
}

export function ClipsPage({ onNavigate, hash }: ClipsPageProps) {
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.replace(/^#/, ''));
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, [hash]);

  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="page-hero-watermark" aria-hidden="true">
          <RaveoleyMark variant="watermark" size={420} />
        </div>
        <p className="eyebrow">PROOF OF FIRE // MEDAL SHOWCASE</p>
        <h1>
          Clips &amp; <span className="flame-word">highlights.</span>
        </h1>
        <p className="page-lead">
          Character art breakdowns of Raveoley’s Heavy flamethrower playbook in THE FINALS. Every live match replay and clutch wipe is hosted unfiltered on Medal.
        </p>
        <div className="page-hero-actions">
          <FlameButton
            href={site.clipsUrl}
            target="_blank"
            rel="noreferrer"
            variant="smoke"
          >
            <RaveoleyMark variant="mono" size={16} />
            <span>Open Medal.tv/u/raveoley</span>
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
            <span>Challenge or squad up</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <section className="editorial-spreads" aria-label="Highlight breakdowns">
        {highlights.map((item, idx) => (
          <article
            key={item.id}
            id={item.id}
            className={`editorial-spread ${idx % 2 === 1 ? 'editorial-spread--flipped' : ''}`}
          >
            <div className="spread-media">
              <picture>
                <source srcSet={`/images/${item.imageBase}.avif`} type="image/avif" />
                <img
                  src={`/images/${item.imageBase}.webp`}
                  alt={item.alt}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="reel-scrim" aria-hidden="true" />
            </div>

            <div className="spread-copy">
              <div className="pillar-meta">
                <span>{item.index}</span>
                <span>{item.tag}</span>
              </div>
              <h2>{item.title}</h2>
              <p className="spread-detail">{item.detail}</p>
              <p className="spread-tactics">{item.tactics.join('  /  ')}</p>
              <a
                href={site.clipsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-action"
              >
                <span>Watch live clips on Medal</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
