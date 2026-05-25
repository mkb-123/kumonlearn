import { motion } from 'framer-motion';
import { useSaveState } from '../hooks/useSaveState';
import { LEVELS } from '../levels';
import { stickerPool } from '../levels/stickerPools';

export function StickerBookPage() {
  const state = useSaveState();

  return (
    <div className="page">
      <h1 className="page-title">Sticker Book ⭐</h1>
      <p className="page-subtitle">
        {state.stickers.length === 0
          ? 'Play worksheets to earn stickers!'
          : `${state.stickers.length} sticker${state.stickers.length === 1 ? '' : 's'} earned`}
      </p>

      {LEVELS.map((lvl) => {
        const earnedHere = state.stickers.filter((s) => s.levelId === lvl.id);
        if (earnedHere.length === 0 && !state.unlockedLevels.includes(lvl.id)) return null;

        const pool = stickerPool(lvl.id);
        const earnedSet = new Set<string>();
        earnedHere.forEach((s) => earnedSet.add(s.emoji));
        // We show: every unique emoji from the pool — coloured if earned, dim if not.
        return (
          <section key={lvl.id} style={{ marginTop: 18 }}>
            <h3
              className="section-label"
              style={{ color: lvl.colour, fontSize: 18 }}
            >
              {lvl.emoji} {lvl.id} · {lvl.title}
              <span style={{ marginLeft: 8, color: 'var(--ink-soft)' }}>
                {earnedHere.length}/{pool.length}
              </span>
            </h3>
            <div className="sticker-grid">
              {pool.map((emoji) => {
                const earned = earnedSet.has(emoji);
                return (
                  <motion.div
                    key={emoji}
                    className={`sticker-cell ${earned ? '' : 'empty'}`}
                    whileTap={earned ? { rotate: [0, -10, 10, -8, 8, 0], scale: 1.1 } : undefined}
                    transition={{ duration: 0.5 }}
                  >
                    {earned ? emoji : '?'}
                  </motion.div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
