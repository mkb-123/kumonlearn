import { useNavigate, useLocation } from 'react-router-dom';
import { useRef } from 'react';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const longPressTimer = useRef<number | null>(null);

  const isHome = location.pathname === '/';
  const isStickers = location.pathname === '/stickers';

  // Long-press on the dim gear opens the parent page.
  // Short-tap does nothing — kids tapping it accidentally don't escape.
  const handleGearDown = () => {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
    longPressTimer.current = window.setTimeout(() => {
      navigate('/parent');
    }, 1200);
  };
  const cancelGear = () => {
    if (longPressTimer.current) {
      window.clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <button
        className={`nav-btn ${isHome ? 'active' : ''}`}
        onClick={() => navigate('/')}
        aria-label="Home"
      >
        🏠
      </button>
      <button
        className={`nav-btn ${isStickers ? 'active' : ''}`}
        onClick={() => navigate('/stickers')}
        aria-label="Sticker book"
      >
        ⭐
      </button>
      <button
        className="nav-btn dim"
        onPointerDown={handleGearDown}
        onPointerUp={cancelGear}
        onPointerLeave={cancelGear}
        onPointerCancel={cancelGear}
        aria-label="Parent zone (long press)"
      >
        ⚙️
      </button>
    </nav>
  );
}
