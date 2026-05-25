import type { LevelDefinition, Question } from '../lib/types';
import { QUESTIONS_PER_WORKSHEET } from '../lib/types';
import { mulberry32, randInt, shuffle } from '../lib/rng';

function maxSumFor(n: number): number {
  const table = [5, 6, 6, 7, 7, 8, 8, 9, 10, 10];
  return table[Math.min(Math.max(n, 1), 10) - 1];
}

export const level2A: LevelDefinition = {
  id: '2A',
  title: 'Add to Ten',
  subtitle: 'Sums up to 10',
  colour: '#06B6D4',
  emoji: '🤖',
  worksheetCount: 10,
  generateWorksheet(n, seed) {
    const rng = mulberry32(seed);
    const maxSum = maxSumFor(n);
    const questions: Question[] = [];
    for (let i = 0; i < QUESTIONS_PER_WORKSHEET; i++) {
      const a = randInt(rng, 1, maxSum - 1);
      const b = randInt(rng, 1, maxSum - a);
      const answer = a + b;
      const candidates = new Set<number>([answer]);
      while (candidates.size < 4) {
        const c = randInt(rng, Math.max(1, answer - 3), Math.min(maxSum + 2, answer + 3));
        if (c !== answer) candidates.add(c);
      }
      const choices = shuffle(rng, Array.from(candidates));
      questions.push({ kind: 'add', a, b, choices, showDots: false });
    }
    return questions;
  },
};
