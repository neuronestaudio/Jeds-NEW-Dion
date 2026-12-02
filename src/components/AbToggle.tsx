import { useEffect, useState } from 'react';

/**
 * Switch for comparing the two homepage heroes: `/` (variant b, the install
 * reel — live) and `/b` (variant a, the lounge photo). Not for visitors: it
 * only renders once the browser has been "armed" — by visiting /b, or by
 * adding ?ab to either URL — and `?ab=0` disarms it again. The flag lives in
 * localStorage so it survives flipping back and forth.
 */
const KEY = 'jed-ab';

export function AbToggle({ current }: { current: 'a' | 'b' }) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('ab') === '0') localStorage.removeItem(KEY);
      else if (params.has('ab') || current === 'a') localStorage.setItem(KEY, '1');
      setArmed(localStorage.getItem(KEY) === '1');
    } catch {
      setArmed(current === 'a');
    }
  }, [current]);

  if (!armed) return null;

  return (
    <div className="ab-toggle" role="group" aria-label="Homepage hero variant">
      <span className="ab-toggle__tag">Hero</span>
      <a href="/" aria-current={current === 'b' ? 'page' : undefined} className="ab-toggle__opt ab-toggle__opt--word">
        Video
      </a>
      <a href="/b" aria-current={current === 'a' ? 'page' : undefined} className="ab-toggle__opt ab-toggle__opt--word">
        Photo
      </a>
      <a href="?ab=0" className="ab-toggle__off" title="Hide this switch">
        ×
      </a>
    </div>
  );
}

export default AbToggle;
