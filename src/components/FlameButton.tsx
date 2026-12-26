import React from 'react';

export type FlameButtonVariant = 'ember' | 'smoke' | 'torch';

interface BaseProps {
  variant?: FlameButtonVariant;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  nudge?: boolean;
  className?: string;
  children: React.ReactNode;
}

type AnchorProps = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type ButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type FlameButtonProps = AnchorProps | ButtonProps;

function FlameLicks() {
  return (
    <span className="flame-btn-licks" aria-hidden="true">
      <svg
        className="flame-crest-svg"
        viewBox="0 0 76 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="flame-tongue flame-tongue--outer"
          d="M8 29C12 21 15 17 19 20C24 12 31 5 35 1C37 10 43 13 48 8C53 14 58 18 66 13C62 21 67 25 71 29H8Z"
          fill="#FF4500"
        />
        <path
          className="flame-tongue flame-tongue--mid"
          d="M16 29C20 22 25 18 29 21C32 14 37 10 40 7C43 14 48 16 53 13C56 18 60 22 64 29H16Z"
          fill="#FF7B1C"
        />
        <path
          className="flame-tongue flame-tongue--core"
          d="M27 29C30 24 34 20 38 14C42 20 47 22 52 29H27Z"
          fill="#FFD45A"
        />
      </svg>

      <svg
        className="flame-tail-svg"
        viewBox="0 0 42 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="flame-tongue flame-tongue--tail"
          d="M36 1C30 7 24 11 16 11C11 11 7 13 3 16C9 10 15 5 24 4C29 3 33 2 36 1Z"
          fill="#FF6B1A"
        />
      </svg>

      <span className="flame-btn-sparks">
        <i />
        <i />
        <i />
      </span>
    </span>
  );
}

export function FlameButton(props: FlameButtonProps) {
  const {
    variant = 'smoke',
    size = 'md',
    fullWidth = false,
    nudge = false,
    className = '',
    children,
    ...rest
  } = props;

  const classes = [
    'flame-btn',
    `flame-btn--${variant}`,
    `flame-btn--${size}`,
    fullWidth ? 'flame-btn--full' : '',
    nudge ? 'flame-btn--nudge' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      <FlameLicks />
      <span className="flame-btn-surface">
        <span className="flame-btn-border" aria-hidden="true" />
        <span className="flame-btn-fill" aria-hidden="true" />
        <span className="flame-btn-sheen" aria-hidden="true" />
        <span className="flame-btn-content">{children}</span>
      </span>
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {inner}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {inner}
    </button>
  );
}
