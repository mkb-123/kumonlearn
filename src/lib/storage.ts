import type { SaveState, LevelId } from './types';

const STORAGE_KEY = 'kumonlearn:v1';

function defaultState(): SaveState {
  return {
    version: 1,
    unlockedLevels: ['7A'],
    worksheetResults: {},
    stickers: [],
  };
}

let cachedState: SaveState | null = null;
const listeners = new Set<() => void>();

function readFromStorage(): SaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as SaveState;
    if (parsed.version !== 1) return defaultState();
    return {
      version: 1,
      unlockedLevels:
        Array.isArray(parsed.unlockedLevels) && parsed.unlockedLevels.length > 0
          ? (parsed.unlockedLevels as LevelId[])
          : ['7A'],
      worksheetResults: parsed.worksheetResults ?? {},
      stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
    };
  } catch {
    return defaultState();
  }
}

function writeToStorage(state: SaveState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // private mode / quota exceeded — fall back to in-memory cache only
  }
}

export function getSaveState(): SaveState {
  if (cachedState === null) {
    cachedState = readFromStorage();
  }
  return cachedState;
}

export function updateSaveState(updater: (prev: SaveState) => SaveState): SaveState {
  const next = updater(getSaveState());
  cachedState = next;
  writeToStorage(next);
  for (const fn of listeners) fn();
  return next;
}

export function resetSaveState(): void {
  cachedState = defaultState();
  writeToStorage(cachedState);
  for (const fn of listeners) fn();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const STORAGE_KEY_PUBLIC = STORAGE_KEY;
