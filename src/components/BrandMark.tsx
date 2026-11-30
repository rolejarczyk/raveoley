import React from 'react';

interface MarkProps {
  variant?: 'color' | 'mono' | 'watermark';
  className?: string;
  size?: number;
}

/**
 * Raveoley geometric flame mark — derived from the twin-tongue torch silhouette.
 * Works cleanly at 16px inside buttons and at 700px+ as a translucent watermark.
 */
export function RaveoleyMark({
  variant = 'color',
  className = '',
  size = 24,
}: MarkProps) {
  const outerFill =
    variant === 'mono'
      ? 'currentColor'
      : variant === 'watermark'
        ? 'url(#raveoleyWatermarkGrad)'
        : '#FF5510';

  const innerFill =
    variant === 'mono'
      ? 'currentColor'
      : variant === 'watermark'
        ? 'url(#raveoleyWatermarkCore)'
        : '#FFB830';

  return (
    <svg
      width={size}
      height={Math.round((size * 48) / 40)}
      viewBox="0 0 40 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {variant === 'watermark' && (
        <defs>
          <linearGradient id="raveoleyWatermarkGrad" x1="20" y1="2" x2="20" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB830" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#FF5510" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FF2E00" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="raveoleyWatermarkCore" x1="21" y1="24" x2="21" y2="39" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0C2" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FF7A2F" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M22.4 2C24.2 11.4 16.5 14.8 18.3 23.2C20.9 21.3 22.9 17.8 23.4 14.4C32.2 21.1 36 29.8 29.8 38.4C24.2 46.1 10.6 46.2 5.4 37.8C1.4 31.2 4.6 22.8 10.2 17.6C10.9 20.6 12.2 22.7 13.7 24C12.1 16.2 17.3 9.2 22.4 2Z"
        fill={outerFill}
      />
      {variant !== 'mono' && (
        <path
          d="M21.2 24.4C21.2 29.7 16.1 32.1 17.8 37.4C19.6 39.2 23.2 38.8 25.1 36.1C27.2 33 25.2 27.6 21.2 24.4Z"
          fill={innerFill}
        />
      )}
    </svg>
  );
}

/**
 * Full Raveoley lockup used in site header and footer.
 */
export function RaveoleyLockup({ className = '' }: { className?: string }) {
  return (
    <span className={`lockup ${className}`}>
      <RaveoleyMark variant="color" size={20} className="lockup-mark" />
      <span className="lockup-text">
        RAVEOLEY<span className="lockup-tag">852</span>
      </span>
    </span>
  );
}
