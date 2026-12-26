import { useState } from 'react';

const lines = ['Hands off my cashout!', 'I called Heavy.', 'Who brought the goo?', 'One more round.'];

export function Mascot({ inactive = false }: { inactive?: boolean }) {
  const [tap, setTap] = useState(0);
  return (
    <button type="button" className="sidekick" disabled={inactive}
      aria-label="Fire up Pocket Heavy" title="Fire up Pocket Heavy"
      onClick={() => setTap(n => n + 1)} onBlur={() => setTap(0)}>
      <picture>
        <source srcSet="/images/mascot.avif" type="image/avif" />
        <img src="/images/mascot.webp" alt="" width="128" height="128" loading="lazy" />
      </picture>
      <span aria-live="polite" className="sidekick-reply">
        {tap > 0 && <span key={tap}>{lines[(tap - 1) % lines.length]}</span>}
      </span>
      {tap > 0 && <span key={tap} className="sidekick-flare" aria-hidden="true" />}
    </button>
  );
}
