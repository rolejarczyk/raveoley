import React, { useCallback, useEffect, useRef, useState } from 'react';

export type ScrollTarget = 'hero' | 'highlights' | 'playstyle' | 'squad-up';

interface StageCallbacks {
  registerStage: (id: 'hero-work' | 'launch-intake', el: HTMLElement | null) => void;
  scrollToTarget: (target: ScrollTarget, instant?: boolean) => void;
  enhanced: boolean;
  heroPhase: 'hero' | 'pause' | 'highlights';
  launchPhase: 'launch' | 'intake';
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function useScrollChoreography(): StageCallbacks {
  const heroWrapRef = useRef<HTMLElement | null>(null);
  const launchWrapRef = useRef<HTMLElement | null>(null);
  const heroProgressRef = useRef<number>(-1);
  const launchProgressRef = useRef<number>(-1);

  const [enhanced, setEnhanced] = useState(false);
  const [heroPhase, setHeroPhase] = useState<'hero' | 'pause' | 'highlights'>('hero');
  const [launchPhase, setLaunchPhase] = useState<'launch' | 'intake'>('launch');

  const evaluateMotionEligibility = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minHeight = window.innerWidth < 768 ? 720 : 640;
    const tallEnough = window.innerHeight >= minHeight;
    const next = !reduced && tallEnough;
    setEnhanced(next);
    document.documentElement.dataset.motion = next ? 'enhanced' : 'static';
    return next;
  }, []);

  const measureAndApply = useCallback(() => {
    const heroEl = heroWrapRef.current;
    const launchEl = launchWrapRef.current;
    const sy = window.scrollY;
    const vh = window.innerHeight;

    if (heroEl) {
      const top = heroEl.offsetTop;
      const travel = Math.max(1, heroEl.offsetHeight - vh);
      const p = clamp01((sy - top) / travel);
      if (Math.abs(p - heroProgressRef.current) > 0.0005) {
        heroProgressRef.current = p;
        heroEl.style.setProperty('--hero-p', p.toFixed(4));
      }
      const nextPhase: 'hero' | 'pause' | 'highlights' =
        p < 0.56 ? 'hero' : p < 0.64 ? 'pause' : 'highlights';
      setHeroPhase((prev) => (prev === nextPhase ? prev : nextPhase));
    }

    if (launchEl) {
      const top = launchEl.offsetTop;
      const travel = Math.max(1, launchEl.offsetHeight - vh);
      const p = clamp01((sy - top) / travel);
      if (Math.abs(p - launchProgressRef.current) > 0.0005) {
        launchProgressRef.current = p;
        launchEl.style.setProperty('--launch-p', p.toFixed(4));
      }
      const nextPhase: 'launch' | 'intake' = p < 0.74 ? 'launch' : 'intake';
      setLaunchPhase((prev) => (prev === nextPhase ? prev : nextPhase));
    }
  }, []);

  useEffect(() => {
    const isEnhanced = evaluateMotionEligibility();
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMqChange = () => {
      const ok = evaluateMotionEligibility();
      if (ok) measureAndApply();
    };
    mq.addEventListener('change', onMqChange);

    if (!isEnhanced) {
      return () => mq.removeEventListener('change', onMqChange);
    }

    let rafId = 0;
    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measureAndApply();
      });
    };

    measureAndApply();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', () => {
      const ok = evaluateMotionEligibility();
      if (ok) schedule();
    });

    const ro = new ResizeObserver(schedule);
    if (heroWrapRef.current) ro.observe(heroWrapRef.current);
    if (launchWrapRef.current) ro.observe(launchWrapRef.current);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('scroll', schedule);
      ro.disconnect();
    };
  }, [evaluateMotionEligibility, measureAndApply]);

  const registerStage = useCallback((id: 'hero-work' | 'launch-intake', el: HTMLElement | null) => {
    if (id === 'hero-work') heroWrapRef.current = el;
    else launchWrapRef.current = el;
  }, []);

  const scrollToTarget = useCallback(
    (target: ScrollTarget, instant = false) => {
      const behavior: ScrollBehavior =
        instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth';

      if (!enhanced) {
        const el =
          target === 'hero'
            ? document.getElementById('hero')
            : document.getElementById(target);
        if (el) {
          el.scrollIntoView({ behavior, block: 'start' });
        }
        return;
      }

      const vh = window.innerHeight;
      if (target === 'hero') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      if (target === 'highlights' && heroWrapRef.current) {
        const top = heroWrapRef.current.offsetTop;
        const travel = Math.max(1, heroWrapRef.current.offsetHeight - vh);
        window.scrollTo({ top: Math.round(top + travel * 0.96), behavior });
        return;
      }
      if (target === 'playstyle' && launchWrapRef.current) {
        const top = launchWrapRef.current.offsetTop;
        const travel = Math.max(1, launchWrapRef.current.offsetHeight - vh);
        window.scrollTo({ top: Math.round(top + travel * 0.6), behavior });
        return;
      }
      if (target === 'squad-up' && launchWrapRef.current) {
        const top = launchWrapRef.current.offsetTop;
        const travel = Math.max(1, launchWrapRef.current.offsetHeight - vh);
        window.scrollTo({ top: Math.round(top + travel), behavior });
      }
    },
    [enhanced]
  );

  return {
    registerStage,
    scrollToTarget,
    enhanced,
    heroPhase,
    launchPhase,
  };
}
