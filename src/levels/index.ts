import type { LevelDefinition, LevelId } from '../lib/types';
import { level7A } from './level7A';
import { level6A } from './level6A';
import { level5A } from './level5A';
import { level4A } from './level4A';
import { level3A } from './level3A';
import { level2A } from './level2A';

export const LEVELS: LevelDefinition[] = [
  level7A,
  level6A,
  level5A,
  level4A,
  level3A,
  level2A,
];

export function getLevel(id: LevelId): LevelDefinition | undefined {
  return LEVELS.find((l) => l.id === id);
}
