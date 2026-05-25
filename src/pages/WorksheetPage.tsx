import { Navigate, useParams } from 'react-router-dom';
import { getLevel } from '../levels';
import { WorksheetRunner } from '../worksheet/Runner';
import { useSaveState } from '../hooks/useSaveState';
import { isLevelUnlocked } from '../lib/progress';
import type { LevelId } from '../lib/types';

export function WorksheetPage() {
  const { levelId, worksheetNumber } = useParams<{
    levelId: string;
    worksheetNumber: string;
  }>();
  const state = useSaveState();
  const level = levelId ? getLevel(levelId as LevelId) : undefined;
  const n = Number(worksheetNumber);

  if (!level) return <Navigate to="/" replace />;
  if (!isLevelUnlocked(state, level.id)) return <Navigate to="/" replace />;
  if (!Number.isInteger(n) || n < 1 || n > level.worksheetCount) {
    return <Navigate to={`/level/${level.id}`} replace />;
  }

  return <WorksheetRunner level={level} worksheetNumber={n} />;
}
