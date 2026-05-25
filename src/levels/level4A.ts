import type { LevelDefinition, Question } from '../lib/types';
import { QUESTIONS_PER_WORKSHEET } from '../lib/types';
import { mulberry32, randInt, shuffle } from '../lib/rng';

function maxNumberFor(n: number): number {
  const table = [60, 70, 80, 90, 100, 120, 140, 160, 200, 220];
  return table[Math.min(Math.max(n, 1), 10) - 1];
}

function sequenceLength(n: number): number {
  return n <= 5 ? 4 : 5;
}

function missingSlotCount(n: number): number {
  if (n <= 4) return 1;
  if (n <= 8) return 1;
  return 2;
}

export const level4A: LevelDefinition = {
  id: '4A',
  title: 'Big Sequences',
  subtitle: 'Numbers up to 220',
  colour: '#22C55E',
  emoji: '🦖',
  worksheetCount: 10,
  generateWorksheet(n, seed) {
    const rng = mulberry32(seed);
    const max = maxNumberFor(n);
    const length = sequenceLength(n);
    const missingCount = missingSlotCount(n);
    const questions: Question[] = [];
    for (let i = 0; i < QUESTIONS_PER_WORKSHEET; i++) {
      const start = randInt(rng, 1, Math.max(1, max - length + 1));
      const full = Array.from({ length }, (_, idx) => start + idx);
      const missingIdxs = new Set<number>();
      while (missingIdxs.size < missingCount) {
        missingIdxs.add(randInt(rng, 0, length - 1));
      }
      const sequence: (number | null)[] = full.map((v, idx) =>
        missingIdxs.has(idx) ? null : v,
      );
      const answer = full.filter((_, idx) => missingIdxs.has(idx));

      const candidates = new Set<number>(answer);
      while (candidates.size < Math.max(3, answer.length + 2)) {
        const a = answer[randInt(rng, 0, answer.length - 1)];
        const c = randInt(rng, Math.max(1, a - 6), Math.min(max + 6, a + 6));
        if (!answer.includes(c) || candidates.size < answer.length) candidates.add(c);
      }
      const choices = shuffle(rng, Array.from(candidates));
      questions.push({ kind: 'fill-missing', sequence, choices, answer });
    }
    return questions;
  },
};
