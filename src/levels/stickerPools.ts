import type { LevelId } from '../lib/types';

const POOLS: Record<LevelId, string[]> = {
  '7A': ['🦁', '🐘', '🐼', '🦒', '🐵', '🦓', '🦏', '🐯', '🦍', '🐨', '🦘', '🦔'],
  '6A': ['🐬', '🐠', '🐙', '🦀', '🐳', '🦈', '🐡', '🦑', '🐚', '🪼', '🦞', '🐢'],
  '5A': ['🚀', '🛸', '🌟', '🪐', '🌙', '☄️', '🌍', '👽', '🌠', '🛰️', '👨‍🚀', '🌌'],
  '4A': ['🦖', '🦕', '🐉', '🥚', '🌋', '🦴', '🪨', '🌿', '🦎', '🐊', '🦣', '🐲'],
  '3A': ['🚒', '🚓', '🚑', '🚕', '🚗', '🚜', '🏎️', '🚌', '🚲', '🛵', '🚐', '🛻'],
  '2A': ['🤖', '👾', '🦾', '⚙️', '🔧', '🪛', '🔩', '🧲', '💡', '🔋', '🛠️', '🪐'],
};

export function pickStickerEmoji(levelId: LevelId, salt: number): string {
  const pool = POOLS[levelId];
  return pool[(salt + Math.floor(Math.random() * pool.length)) % pool.length];
}

export function stickerPool(levelId: LevelId): string[] {
  return POOLS[levelId];
}
