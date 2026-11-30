import React, { useEffect, useRef } from 'react';
import { RaveoleyMark } from './BrandMark';

interface EmberPoint {
  x: number;
  y: number;
  size: number;
  opacity: number;
  warm: boolean;
}

// Fixed, irregular static ember coordinates (fallback & reduced-motion layer)
const EMBER_FIELD: EmberPoint[] = [
  { x: 7, y: 14, size: 2, opacity: 0.45, warm: false },
  { x: 13, y: 31, size: 3, opacity: 0.72, warm: true },
  { x: 18, y: 68, size: 2, opacity: 0.35, warm: false },
  { x: 22, y: 11, size: 2, opacity: 0.55, warm: true },
  { x: 26, y: 47, size: 1.5, opacity: 0.4, warm: false },
  { x: 31, y: 82, size: 3, opacity: 0.65, warm: true },
  { x: 35, y: 23, size: 2, opacity: 0.48, warm: false },
  { x: 41, y: 59, size: 2.5, opacity: 0.6, warm: true },
  { x: 44, y: 9, size: 2, opacity: 0.38, warm: false },
  { x: 49, y: 74, size: 2, opacity: 0.5, warm: true },
  { x: 54, y: 19, size: 3, opacity: 0.68, warm: true },
  { x: 58, y: 41, size: 1.5, opacity: 0.32, warm: false },
  { x: 63, y: 88, size: 2, opacity: 0.52, warm: false },
  { x: 67, y: 27, size: 2.5, opacity: 0.74, warm: true },
  { x: 71, y: 63, size: 2, opacity: 0.42, warm: false },
  { x: 76, y: 13, size: 2, opacity: 0.58, warm: true },
  { x: 81, y: 49, size: 3, opacity: 0.7, warm: true },
  { x: 85, y: 77, size: 1.5, opacity: 0.36, warm: false },
  { x: 89, y: 22, size: 2, opacity: 0.52, warm: false },
  { x: 93, y: 61, size: 2.5, opacity: 0.66, warm: true },
  { x: 9, y: 84, size: 2, opacity: 0.42, warm: true },
  { x: 15, y: 52, size: 2, opacity: 0.34, warm: false },
  { x: 28, y: 34, size: 1.5, opacity: 0.44, warm: false },
  { x: 38, y: 91, size: 2, opacity: 0.48, warm: true },
  { x: 47, y: 29, size: 2, opacity: 0.36, warm: false },
  { x: 52, y: 53, size: 1.5, opacity: 0.28, warm: false },
  { x: 61, y: 12, size: 2.5, opacity: 0.62, warm: true },
  { x: 69, y: 79, size: 2, opacity: 0.46, warm: false },
  { x: 74, y: 38, size: 2, opacity: 0.5, warm: true },
  { x: 79, y: 92, size: 2.5, opacity: 0.56, warm: true },
  { x: 87, y: 35, size: 1.5, opacity: 0.38, warm: false },
  { x: 95, y: 16, size: 2, opacity: 0.54, warm: true },
];

interface Spark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  ax: number;
  size: number;
  life: number;
  maxLife: number;
  swirlFreq: number;
  swirlAmp: number;
  swirlPhase: number;
  flickerFreq: number;
  flickerPhase: number;
  heat: number;
}

function createSpark(width: number, height: number, seedProgress = 0): Spark {
  // Concentrate most sparks in the central thermal updraft, with wider strays at the edges
  const centered = Math.random() < 0.72;
  const spreadX = centered
    ? (0.5 + ((Math.random() + Math.random()) * 0.5 - 0.5) * 0.88) * width
    : Math.random() * width;

  const isFast = Math.random() < 0.42;
  const maxLife = isFast ? 1.9 + Math.random() * 1.9 : 3.2 + Math.random() * 2.8;
  const vy = -(isFast ? 150 + Math.random() * 150 : 65 + Math.random() * 85);
  const vx = (Math.random() - 0.5) * (isFast ? 68 : 42);
  const yStart = height + 10 - seedProgress * height * 1.05;
  const xStart = spreadX + seedProgress * vx * 0.9;

  return {
    x: xStart,
    y: yStart,
    prevX: xStart,
    prevY: yStart,
    vx,
    vy,
    ax: (Math.random() - 0.5) * 24,
    size: isFast ? 1.1 + Math.random() * 1.3 : 1.5 + Math.random() * 1.9,
    life: seedProgress * maxLife,
    maxLife,
    swirlFreq: 1.8 + Math.random() * 3.4,
    swirlAmp: 22 + Math.random() * 58,
    swirlPhase: Math.random() * Math.PI * 2,
    flickerFreq: 9 + Math.random() * 16,
    flickerPhase: Math.random() * Math.PI * 2,
    heat: isFast ? 0.8 + Math.random() * 0.2 : 0.45 + Math.random() * 0.45,
  };
}

/**
 * Persistent atmospheric backdrop shared by Scene 3 (Built to burn) and Scene 4 (Squad up):
 * 1) Still irregular ember field
 * 2) Physics-driven turbulent rising fire sparks canvas (prefers-reduced-motion: no-preference)
 * 3) Giant translucent Raveoley flame watermark
 * 4) Two slow-drifting thermal heat-haze plumes
 */
export function EmberBackdrop() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      canvas.dataset.sparks = 'reduced';
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let sparks: Spark[] = [];
    let rafId = 0;
    let visible = true;
    let lastTime = performance.now();
    let elapsed = 0;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 54 : 88;
      if (sparks.length === 0) {
        sparks = Array.from({ length: targetCount }, () =>
          createSpark(width, height, Math.random())
        );
      } else if (sparks.length !== targetCount) {
        while (sparks.length < targetCount) {
          sparks.push(createSpark(width, height, Math.random()));
        }
        sparks.length = targetCount;
      }
    };

    const tick = (now: number) => {
      if (!visible || mq.matches) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife || s.y < -24 || s.x < -60 || s.x > width + 60) {
          sparks[i] = createSpark(width, height, 0);
          continue;
        }

        s.prevX = s.x;
        s.prevY = s.y;

        // Thermal air eddy turbulence + gentle upward deceleration as embers cool
        const t = elapsed;
        const eddyX =
          Math.sin(t * s.swirlFreq + s.swirlPhase) * s.swirlAmp +
          Math.cos(t * s.swirlFreq * 1.67 + s.swirlPhase * 1.4) * s.swirlAmp * 0.45;
        const eddyY = Math.sin(t * (s.swirlFreq * 0.85) + s.swirlPhase) * 16;

        s.vx += s.ax * dt;
        s.vx *= Math.pow(0.92, dt * 10);
        s.vy *= Math.pow(0.985, dt * 10);

        s.x += (s.vx + eddyX) * dt;
        s.y += (s.vy + eddyY) * dt;

        const lifeRatio = s.life / s.maxLife;
        const envelope =
          lifeRatio < 0.12
            ? lifeRatio / 0.12
            : Math.pow(Math.max(0, 1 - (lifeRatio - 0.12) / 0.88), 1.35);

        const flicker =
          0.58 + 0.42 * Math.sin(t * s.flickerFreq + s.flickerPhase);
        const alpha = Math.min(1, envelope * flicker * (0.65 + s.heat * 0.35));
        if (alpha <= 0.02) continue;

        // Cooling color curve: white-gold core -> amber -> deep molten orange-red
        const cool = Math.min(1, lifeRatio * 1.15);
        const g = Math.round(230 * (1 - cool * 0.68) + 65 * cool);
        const b = Math.round(145 * Math.max(0, 1 - cool * 1.65));

        const dx = s.x - s.prevX;
        const dy = s.y - s.prevY;
        const tailScale = 2.6;
        const tailX = s.x - dx * tailScale;
        const tailY = s.y - dy * tailScale;

        // Glowing motion-blurred spark streak
        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, `rgba(255, 72, 12, 0)`);
        grad.addColorStop(0.55, `rgba(255, ${Math.max(90, g - 35)}, 20, ${(alpha * 0.55).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, ${g}, ${b}, ${alpha.toFixed(3)})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = s.size * 1.15;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // Warm outer bloom
        ctx.fillStyle = `rgba(255, 92, 18, ${(alpha * 0.24).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Hot pinpoint core
        ctx.fillStyle = `rgba(255, ${Math.min(255, g + 25)}, ${Math.min(255, b + 55)}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    canvas.dataset.sparks = 'active';

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        const nowVisible = entries.some((e) => e.isIntersecting);
        if (nowVisible === visible) return;
        visible = nowVisible;
        if (visible && !rafId && !mq.matches) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0 }
    );
    io.observe(host);

    const onMotionChange = () => {
      if (mq.matches) {
        canvas.dataset.sparks = 'reduced';
        ctx.clearRect(0, 0, width, height);
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        canvas.dataset.sparks = 'active';
        if (visible && !rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      }
    };
    mq.addEventListener('change', onMotionChange);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div ref={hostRef} className="ember-backdrop" aria-hidden="true">
      <div className="ember-field">
        {EMBER_FIELD.map((pt, i) => (
          <span
            key={i}
            className={`ember-dot ${pt.warm ? 'ember-dot--warm' : ''}`}
            style={{
              left: `${pt.x}%`,
              top: `${pt.y}%`,
              width: `${pt.size}px`,
              height: `${pt.size}px`,
              opacity: pt.opacity,
            }}
          />
        ))}
      </div>

      <canvas ref={canvasRef} className="spark-canvas" />

      <div className="ember-haze ember-haze--primary" />
      <div className="ember-haze ember-haze--secondary" />

      <div className="ember-watermark">
        <RaveoleyMark variant="watermark" size={640} />
      </div>
    </div>
  );
}
