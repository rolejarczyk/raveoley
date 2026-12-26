import { Mascot } from '../components/Mascot';
import React, { useEffect } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { RaveoleyMark } from '../components/BrandMark';
import { EmberBackdrop } from '../components/EmberBackdrop';
import { FlameButton } from '../components/FlameButton';
import { HighlightsCarousel } from '../components/HighlightsCarousel';
import { ScrollTarget, useScrollChoreography } from '../components/ScrollStory';
import { SquadUpForm } from '../components/SquadUpForm';
import { playstylePillars, site } from '../data/raveoley';

interface HomePageProps {
  onNavigate: (path: string) => void;
  hash?: string;
}

export function HomePage({ onNavigate, hash }: HomePageProps) {
  const { registerStage, scrollToTarget, enhanced, heroPhase, launchPhase } =
    useScrollChoreography();

  useEffect(() => {
    if (!hash) return;
    const clean = hash.replace(/^#/, '') as ScrollTarget;
    if (clean === 'highlights' || clean === 'playstyle' || clean === 'squad-up') {
      const timer = window.setTimeout(() => scrollToTarget(clean, false), 60);
      return () => window.clearTimeout(timer);
    }
  }, [hash, scrollToTarget]);

  const heroInactive = enhanced && heroPhase !== 'hero';
  const highlightsInactive = enhanced && heroPhase !== 'highlights';
  const launchInactive = enhanced && launchPhase !== 'launch';
  const intakeInactive = enhanced && launchPhase !== 'intake';

  return (
    <>
      {/* Scene 1 & 2: Hero -> Selected Highlights (one-cell sticky dissolve, 95svh travel) */}
      <div
        className="stage-wrap stage-wrap--hero"
        ref={(el) => registerStage('hero-work', el)}
      >
        <div className="stage-sticky">
          <section
            id="hero"
            className="scene-layer hero-layer"
            aria-label="Hero"
            aria-hidden={heroInactive || undefined}
          >
            <div className="hero-media-layer" aria-hidden="true">
              <picture className="hero-picture">
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/hero-mobile.avif"
                  type="image/avif"
                />
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/hero-mobile.webp"
                  type="image/webp"
                />
                <source srcSet="/images/hero.avif" type="image/avif" />
                <img
                  src="/images/hero.webp"
                  alt="Raveoley in his yellow Heavy rig wielding a flamethrower against a roaring wall of fire"
                  className="hero-art"
                  width={1600}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <div className="hero-scrim" />
            </div>

            <div className="hero-copy-layer">
              <div className="hero-copy-inner">
                <p className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  THE FINALS // HEAVY MAIN
                </p>
                <h1>
                  Some play
                  <br />
                  with fire.
                  <br />
                  He <span className="flame-word">mains</span> it.
                </h1>
                <p className="hero-lead">
                  Relentless Heavy flamethrower pressure in THE FINALS. Built for close-quarters cashout locks, arena wipes, and unfiltered clips.
                </p>

                <div className="hero-actions">
                  <FlameButton
                    href={site.clipsUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="smoke"
                    nudge
                    tabIndex={heroInactive ? -1 : 0}
                  >
                    <RaveoleyMark variant="mono" size={17} />
                    <span>Watch the heat</span>
                    <ArrowUpRight size={17} className="btn-arrow" />
                  </FlameButton>

                  <a
                    href="#highlights"
                    className="text-action"
                    tabIndex={heroInactive ? -1 : 0}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget('highlights');
                    }}
                  >
                    <span>Explore highlights</span>
                    <ArrowDown size={15} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section
            id="highlights"
            className="scene-layer work-layer"
            aria-label="Selected highlights"
            aria-hidden={highlightsInactive || undefined}
          >
            <div className="work-watermark" aria-hidden="true">
              <RaveoleyMark variant="watermark" size={560} />
            </div>
            <HighlightsCarousel onNavigate={onNavigate} inactive={highlightsInactive} />
          </section>
        </div>
      </div>

      {/* Scene 3 & 4: Built to Burn -> Squad Up Intake (persistent ember backdrop, 160svh travel) */}
      <div
        className="stage-wrap stage-wrap--launch"
        ref={(el) => registerStage('launch-intake', el)}
      >
        <div className="stage-sticky">
          <EmberBackdrop />

          <section
            id="playstyle"
            className="scene-layer launch-layer"
            aria-label="Playstyle and loadout"
            aria-hidden={launchInactive || undefined}
          >
            <div className="launch-inner">
              <div className="launch-headline-slot">
                <Mascot inactive={launchInactive} />
                <h2 className="launch-title">
                  Built to <span className="flame-word">burn.</span>
                </h2>
              </div>

              <div className="launch-pillars" aria-label="Core playstyle pillars">
                {playstylePillars.map((pillar, idx) => (
                  <article
                    key={pillar.index}
                    className={`pillar-col pillar-col--${idx + 1}`}
                  >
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

              <div className="launch-direct-row">
                <a
                  href="#squad-up"
                  className="text-action"
                  tabIndex={launchInactive ? -1 : 0}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('squad-up');
                  }}
                >
                  <span>Jump to Squad Up</span>
                  <ArrowDown size={15} />
                </a>
              </div>
            </div>
          </section>

          <section
            id="squad-up"
            className="scene-layer intake-layer"
            aria-label="Squad up and challenges"
            aria-hidden={intakeInactive || undefined}
          >
            <SquadUpForm inactive={intakeInactive} compact />
          </section>
        </div>
      </div>
    </>
  );
}
