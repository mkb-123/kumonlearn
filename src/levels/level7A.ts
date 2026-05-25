import type { LevelDefinition, Question } from '../lib/types';
import { QUESTIONS_PER_WORKSHEET } from '../lib/types';
import { mulberry32, sample, randInt } from '../lib/rng';

// Worksheet 1: count to 5, ramping up to 30 by worksheet 10.
function maxNumberFor(n: number): number {
  // n=1 -> 5, n=2 -> 8, n=3 -> 10, n=4 -> 12, n=5 -> 15,
  // n=6 -> 18, n=7 -> 20, n=8 -> 24, n=9 -> 28, n=10 -> 30
  const table = [5, 8, 10, 12, 15, 18, 20, 24, 28, 30];
  return table[Math.min(Math.max(n, 1), 10) - 1];
}

function bubbleCountFor(n: number): number {
  if (n <= 2) return 5;
  if (n <= 5) return 6;
  if (n <= 8) return 7;
  return 8;
}

export const level7A: LevelDefinition = {
  id: '7A',
  title: 'Counting',
  subtitle: 'Tap the numbers in order',
  colour: '#FFB400',
  emoji: '🦁',
  worksheetCount: 10,
  generateWorksheet(n, seed) {
    const rng = mulberry32(seed);
    const max = maxNumberFor(n);
    const bubbles = bubbleCountFor(n);
    const questions: Question[] = [];
    for (let i = 0; i < QUESTIONS_PER_WORKSHEET; i++) {
      // Pick a consecutive run most of the time, occasionally a non-consecutive set
      const consecutive = i % 3 !== 0;
      let numbers: number[];
      if (consecutive) {
        const start = randInt(rng, 1, Math.max(1, max - bubbles + 1));
        numbers = Array.from({ length: bubbles }, (_, k) => start + k);
      } else {
        const pool = Array.from({ length: max }, (_, k) => k + 1);
        numbers = sample(rng, pool, bubbles).sort((a, b) => a - b);
      }
      questions.push({ kind: 'tap-in-order', numbers });
    }
    return questions;
  },
};
