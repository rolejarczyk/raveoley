import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { highlights, site } from '../data/raveoley';

interface HighlightsCarouselProps {
  onNavigate: (path: string) => void;
  inactive?: boolean;
}

export function HighlightsCarousel({ onNavigate, inactive = false }: HighlightsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncControls = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    syncControls();
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(syncControls);
    ro.observe(el);
    return () => ro.disconnect();
  }, [syncControls]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('.work-card');
    const step = firstCard ? firstCard.offsetWidth + 24 : Math.round(el.clientWidth * 0.78);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="highlights-shell">
      <div className="highlights-head">
        <div>
          <p className="eyebrow">PROOF OF FIRE</p>
          <h2>Selected highlights.</h2>
        </div>

        <div className="highlights-controls">
          <div className="carousel-nav" role="group" aria-label="Highlight carousel controls">
            <button
              type="button"
              className="carousel-btn"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev || inactive}
              tabIndex={inactive ? -1 : 0}
              aria-label="Previous highlight"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="carousel-btn"
              onClick={() => scrollByCard(1)}
              disabled={!canNext || inactive}
              tabIndex={inactive ? -1 : 0}
              aria-label="Next highlight"
            >
              <ArrowRight size={18} />
            </button>
          </div>
          <a
            href="/clips"
            className="text-action"
            tabIndex={inactive ? -1 : 0}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/clips');
            }}
          >
            All showcases <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div
        ref={trackRef}
        className="work-carousel"
        onScroll={syncControls}
        tabIndex={inactive ? -1 : 0}
        role="region"
        aria-label="Raveoley highlights carousel"
      >
        {highlights.map((item) => (
          <article key={item.id} className="work-card">
            <a
              href={`/clips#${item.id}`}
              className="work-card-link"
              tabIndex={inactive ? -1 : 0}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/clips#${item.id}`);
              }}
            >
              <div className="work-card-media">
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
              <div className="work-card-body">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="work-card-cta">
                  Inspect breakdown <ArrowUpRight size={15} />
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>

      <div className="highlights-foot">
        <span className="mono-note">
          Character art previews — live gameplay clips hosted on Medal.
        </span>
        <a
          href={site.clipsUrl}
          target="_blank"
          rel="noreferrer"
          className="text-action"
          tabIndex={inactive ? -1 : 0}
        >
          Open Medal.tv/u/raveoley <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}
