import type { LevelDefinition, Question } from '../lib/types';
import { QUESTIONS_PER_WORKSHEET } from '../lib/types';
import { mulberry32, sample, randInt, shuffle } from '../lib/rng';

function maxNumberFor(n: number): number {
  const table = [15, 20, 25, 30, 35, 40, 45, 50, 50, 50];
  return table[Math.min(Math.max(n, 1), 10) - 1];
}

export const level6A: LevelDefinition = {
  id: '6A',
  title: 'Find & Order',
  subtitle: 'Find numbers and put them in order',
  colour: '#3FB8FF',
  emoji: '🐬',
  worksheetCount: 10,
  generateWorksheet(n, seed) {
    const rng = mulberry32(seed);
    const max = maxNumberFor(n);
    const questions: Question[] = [];
    for (let i = 0; i < QUESTIONS_PER_WORKSHEET; i++) {
      const useFind = i % 2 === 0;
      if (useFind) {
        const target = randInt(rng, 1, max);
        const distractors = sample(
          rng,
          Array.from({ length: max }, (_, k) => k + 1).filter((x) => x !== target),
          11,
        );
        const grid = shuffle(rng, [target, ...distractors]);
        questions.push({ kind: 'find-number', target, grid });
      } else {
        const start = randInt(rng, 1, Math.max(1, max - 3));
        const ordered = [start, start + 1, start + 2, start + 3];
        const scrambled = shuffle(rng, ordered);
        // Ensure scrambled isn't already in order
        const finalScrambled =
          scrambled.every((v, idx) => v === ordered[idx])
            ? [scrambled[1], scrambled[0], scrambled[2], scrambled[3]]
            : scrambled;
        questions.push({ kind: 'tap-swap', sequence: finalScrambled });
      }
    }
    return questions;
  },
};
