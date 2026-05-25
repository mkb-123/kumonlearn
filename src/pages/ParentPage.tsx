import { useNavigate } from 'react-router-dom';
import { useSaveState } from '../hooks/useSaveState';
import { LEVELS } from '../levels';
import { levelStats, isLevelUnlocked } from '../lib/progress';
import { resetSaveState } from '../lib/storage';
import { BigButton } from '../components/Button';

export function ParentPage() {
  const navigate = useNavigate();
  const state = useSaveState();

  const onReset = () => {
    const ok = window.confirm(
      "Reset all progress? This will clear all stickers and unlocked levels.",
    );
    if (ok) {
      resetSaveState();
      navigate('/');
    }
  };

  const totalStickers = state.stickers.length;

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="icon-btn" onClick={() => navigate('/')} aria-label="Back">
          ←
        </button>
        <h1 className="page-title" style={{ margin: 0, flex: 1, textAlign: 'left' }}>
          Parent Zone
        </h1>
      </div>
      <p className="page-subtitle" style={{ textAlign: 'left' }}>
        Per-level progress and reset.
      </p>

      <div className="parent-card">
        <h3>Overview</h3>
        <div className="parent-row">
          <span>Stickers earned</span>
          <strong>{totalStickers}</strong>
        </div>
        <div className="parent-row">
          <span>Levels unlocked</span>
          <strong>{state.unlockedLevels.length} / {LEVELS.length}</strong>
        </div>
      </div>

      {LEVELS.map((lvl) => {
        const stats = levelStats(state, lvl.id);
        const results = state.worksheetResults[lvl.id] ?? {};
        const attempts = Object.values(results).reduce((acc, r) => acc + r.attempts, 0);
        const unlocked = isLevelUnlocked(state, lvl.id);
        return (
          <div className="parent-card" key={lvl.id}>
            <h3 style={{ color: lvl.colour }}>
              {lvl.id} · {lvl.title} {!unlocked && '🔒'} {stats.complete && '✓'}
            </h3>
            <div className="parent-row">
              <span>Worksheets passed (≥ 8/10)</span>
              <strong>{stats.passed} / {stats.total}</strong>
            </div>
            <div className="parent-row">
              <span>Total attempts</span>
              <strong>{attempts}</strong>
            </div>
          </div>
        );
      })}

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
        <BigButton className="danger" onClick={onReset}>
          Reset all progress
        </BigButton>
      </div>
    </div>
  );
}
