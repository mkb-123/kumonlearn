import {
  LEVEL_ORDER,
  PASS_THRESHOLD,
  WORKSHEETS_TO_COMPLETE_LEVEL,
  type LevelId,
  type SaveState,
  type Sticker,
} from './types';
import { updateSaveState } from './storage';
import { LEVELS } from '../levels';
import { pickStickerEmoji } from '../levels/stickerPools';

export function isLevelUnlocked(state: SaveState, levelId: LevelId): boolean {
  return state.unlockedLevels.includes(levelId);
}

export function worksheetResultFor(
  state: SaveState,
  levelId: LevelId,
  worksheetNumber: number,
) {
  return state.worksheetResults[levelId]?.[worksheetNumber];
}

export function isWorksheetPassed(
  state: SaveState,
  levelId: LevelId,
  worksheetNumber: number,
): boolean {
  const r = worksheetResultFor(state, levelId, worksheetNumber);
  return !!r && r.bestScore >= PASS_THRESHOLD;
}

export function passedWorksheetCount(state: SaveState, levelId: LevelId): number {
  const results = state.worksheetResults[levelId] ?? {};
  let count = 0;
  for (const key of Object.keys(results)) {
    const r = results[Number(key)];
    if (r && r.bestScore >= PASS_THRESHOLD) count++;
  }
  return count;
}

export function isLevelComplete(state: SaveState, levelId: LevelId): boolean {
  return passedWorksheetCount(state, levelId) >= WORKSHEETS_TO_COMPLETE_LEVEL;
}

export function nextLevelOf(levelId: LevelId): LevelId | null {
  const idx = LEVEL_ORDER.indexOf(levelId);
  if (idx < 0 || idx >= LEVEL_ORDER.length - 1) return null;
  return LEVEL_ORDER[idx + 1];
}

export interface RecordWorksheetOutcome {
  newSticker: Sticker;
  unlockedLevel: LevelId | null;
  levelJustCompleted: boolean;
}

export function recordWorksheetResult(
  levelId: LevelId,
  worksheetNumber: number,
  score: number,
): RecordWorksheetOutcome {
  let result: RecordWorksheetOutcome = {
    newSticker: { id: '', emoji: '', levelId, earnedAt: 0 },
    unlockedLevel: null,
    levelJustCompleted: false,
  };

  updateSaveState((prev) => {
    const prevResults = prev.worksheetResults[levelId] ?? {};
    const prevForSheet = prevResults[worksheetNumber];
    const merged = {
      attempts: (prevForSheet?.attempts ?? 0) + 1,
      bestScore: Math.max(prevForSheet?.bestScore ?? 0, score),
      lastPlayed: Date.now(),
    };
    const worksheetResults = {
      ...prev.worksheetResults,
      [levelId]: { ...prevResults, [worksheetNumber]: merged },
    };

    const sticker: Sticker = {
      id: `${levelId}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`,
      emoji: pickStickerEmoji(levelId, prev.stickers.length),
      levelId,
      earnedAt: Date.now(),
    };

    const stickers = [...prev.stickers, sticker];

    // Check level completion against the new state
    const tentativeState: SaveState = { ...prev, worksheetResults, stickers };
    const wasComplete = isLevelComplete(prev, levelId);
    const nowComplete = isLevelComplete(tentativeState, levelId);
    const levelJustCompleted = !wasComplete && nowComplete;

    let unlockedLevels = prev.unlockedLevels;
    let unlockedLevel: LevelId | null = null;
    if (levelJustCompleted) {
      const next = nextLevelOf(levelId);
      if (next && !unlockedLevels.includes(next)) {
        unlockedLevels = [...unlockedLevels, next];
        unlockedLevel = next;
      }
    }

    result = { newSticker: sticker, unlockedLevel, levelJustCompleted };

    return { ...tentativeState, unlockedLevels };
  });

  return result;
}

export function levelStats(state: SaveState, levelId: LevelId) {
  const level = LEVELS.find((l) => l.id === levelId);
  const total = level?.worksheetCount ?? 10;
  const passed = passedWorksheetCount(state, levelId);
  return { total, passed, complete: passed >= WORKSHEETS_TO_COMPLETE_LEVEL };
}
