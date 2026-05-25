import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LEVELS } from '../levels';
import { useSaveState } from '../hooks/useSaveState';
import { isLevelUnlocked, levelStats } from '../lib/progress';

export function HomePage() {
  const navigate = useNavigate();
  const state = useSaveState();

  return (
    <div className="page">
      <h1 className="page-title">Maths Fun! 🌟</h1>
      <p className="page-subtitle">Pick a level to play</p>
      <div className="level-grid">
        {LEVELS.map((lvl, i) => {
          const unlocked = isLevelUnlocked(state, lvl.id);
          const { passed, total, complete } = levelStats(state, lvl.id);
          return (
            <motion.button
              key={lvl.id}
              className={`level-tile ${unlocked ? '' : 'locked'}`}
              style={{ background: unlocked ? lvl.colour : undefined }}
              onClick={() => unlocked && navigate(`/level/${lvl.id}`)}
              whileTap={unlocked ? { scale: 0.96 } : undefined}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i, type: 'spring', stiffness: 240, damping: 22 }}
              disabled={!unlocked}
              aria-label={`Level ${lvl.id} ${lvl.title}${unlocked ? '' : ' (locked)'}`}
            >
              <div className="level-id">{lvl.id}</div>
              <div className="level-emoji">{lvl.emoji}</div>
              <div className="level-title">{lvl.title}</div>
              {unlocked && (passed > 0 || complete) && (
                <div className="progress-pill">
                  {complete ? '✓ Done' : `${passed}/${total}`}
                </div>
              )}
              {!unlocked && <div className="lock-badge">🔒</div>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
