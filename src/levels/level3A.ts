import type { LevelDefinition, Question } from '../lib/types';
import { QUESTIONS_PER_WORKSHEET } from '../lib/types';
import { mulberry32, randInt, shuffle } from '../lib/rng';

function addersFor(n: number): number[] {
  if (n <= 3) return [1];
  if (n <= 6) return [1, 2];
  return [1, 2, 3];
}

function maxAFor(n: number): number {
  // operand a stays small to keep sums manageable
  const table = [5, 5, 6, 6, 7, 7, 7, 8, 8, 9];
  return table[Math.min(Math.max(n, 1), 10) - 1];
}

export const level3A: LevelDefinition = {
  id: '3A',
  title: 'First Plus',
  subtitle: 'Adding 1, 2 and 3',
  colour: '#EF4444',
  emoji: '🚒',
  worksheetCount: 10,
  generateWorksheet(n, seed) {
    const rng = mulberry32(seed);
    const adders = addersFor(n);
    const maxA = maxAFor(n);
    const questions: Question[] = [];
    for (let i = 0; i < QUESTIONS_PER_WORKSHEET; i++) {
      const a = randInt(rng, 1, maxA);
      const b = adders[randInt(rng, 0, adders.length - 1)];
      const answer = a + b;
      const candidates = new Set<number>([answer]);
      while (candidates.size < 3) {
        const c = randInt(rng, Math.max(1, answer - 2), answer + 2);
        if (c !== answer) candidates.add(c);
      }
      const choices = shuffle(rng, Array.from(candidates));
      questions.push({ kind: 'add', a, b, choices, showDots: true });
    }
    return questions;
  },
};
