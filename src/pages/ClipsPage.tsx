import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RaveoleyMark } from '../components/BrandMark';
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
          <a
            href={site.clipsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outlined"
          >
            <RaveoleyMark variant="mono" size={16} />
            <span>Open Medal.tv/u/raveoley</span>
            <ArrowUpRight size={16} className="btn-arrow" />
          </a>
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

      <section className="case-grid" aria-label="Highlight breakdowns">
        {highlights.map((item) => (
          <article key={item.id} id={item.id} className="case-card">
            <div className="case-media">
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
              <div className="work-card-scrim" aria-hidden="true" />
              <span className="work-card-badge">
                {item.index} // {item.tag}
              </span>
            </div>

            <div className="case-body">
              <h2>{item.title}</h2>
              <p className="case-summary">{item.detail}</p>
              <ul className="tactic-list">
                {item.tactics.map((tactic) => (
                  <li key={tactic}>{tactic}</li>
                ))}
              </ul>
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
