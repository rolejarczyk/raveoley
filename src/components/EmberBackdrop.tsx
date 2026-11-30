import React from 'react';
import { RaveoleyMark } from './BrandMark';

interface EmberPoint {
  x: number;
  y: number;
  size: number;
  opacity: number;
  warm: boolean;
}

// Fixed, irregular ember coordinates so the field remains crisp and stationary
// like Obros's still starfield, avoiding flicker behind foreground typography.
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

/**
 * Persistent atmospheric backdrop shared by Scene 3 (Built to burn) and Scene 4 (Squad up):
 * 1) Still irregular ember field
 * 2) Giant translucent Raveoley flame watermark
 * 3) Two slow-drifting thermal heat-haze plumes
 */
export function EmberBackdrop() {
  return (
    <div className="ember-backdrop" aria-hidden="true">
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

      <div className="ember-haze ember-haze--primary" />
      <div className="ember-haze ember-haze--secondary" />

      <div className="ember-watermark">
        <RaveoleyMark variant="watermark" size={640} />
      </div>
    </div>
  );
}
