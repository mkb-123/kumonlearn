import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getLevel } from '../levels';
import { useSaveState } from '../hooks/useSaveState';
import { isLevelUnlocked, isWorksheetPassed } from '../lib/progress';
import type { LevelId } from '../lib/types';

export function LevelPage() {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();
  const state = useSaveState();

  const level = levelId ? getLevel(levelId as LevelId) : undefined;
  if (!level) return <Navigate to="/" replace />;
  if (!isLevelUnlocked(state, level.id)) return <Navigate to="/" replace />;

  return (
    <div className="page" style={{ ['--accent' as string]: level.colour }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="icon-btn" onClick={() => navigate('/')} aria-label="Back">
          ←
        </button>
        <div style={{ flex: 1 }}>
          <h1 className="page-title" style={{ textAlign: 'left', color: level.colour, margin: 0 }}>
            {level.id} · {level.title}
          </h1>
          <p className="page-subtitle" style={{ textAlign: 'left', margin: 0 }}>{level.subtitle}</p>
        </div>
        <div style={{ fontSize: 48 }}>{level.emoji}</div>
      </div>

      <p className="section-label">Pick a worksheet</p>
      <div className="worksheet-grid">
        {Array.from({ length: level.worksheetCount }, (_, i) => i + 1).map((n) => {
          const passed = isWorksheetPassed(state, level.id, n);
          return (
            <motion.button
              key={n}
              className={`worksheet-tile ${passed ? 'passed' : ''}`}
              onClick={() => navigate(`/level/${level.id}/worksheet/${n}`)}
              whileTap={{ scale: 0.94 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.02 * n, type: 'spring', stiffness: 280, damping: 20 }}
              aria-label={`Worksheet ${n}${passed ? ' (completed)' : ''}`}
            >
              {n}
              {passed && <span className="star">⭐</span>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
