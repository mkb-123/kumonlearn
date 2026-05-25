import type { LevelDefinition, Question } from '../lib/types';
import { QUESTIONS_PER_WORKSHEET } from '../lib/types';
import { mulberry32, randInt, shuffle } from '../lib/rng';

function maxNumberFor(n: number): number {
  const table = [20, 25, 30, 35, 40, 45, 50, 50, 50, 50];
  return table[Math.min(Math.max(n, 1), 10) - 1];
}

function buildFillMissing(rng: () => number, max: number): Question {
  const length = 4;
  const start = randInt(rng, 1, Math.max(1, max - length + 1));
  const full = Array.from({ length }, (_, i) => start + i);
  const missingIdx = randInt(rng, 0, length - 1);
  const sequence: (number | null)[] = full.map((v, i) => (i === missingIdx ? null : v));
  const answer = full[missingIdx];
  const candidates = new Set<number>([answer]);
  while (candidates.size < 3) {
    const c = randInt(rng, Math.max(1, answer - 5), Math.min(max + 5, answer + 5));
    if (c !== answer) candidates.add(c);
  }
  const choices = shuffle(rng, Array.from(candidates));
  return { kind: 'fill-missing', sequence, choices, answer: [answer] };
}

export const level5A: LevelDefinition = {
  id: '5A',
  title: 'Missing Numbers',
  subtitle: 'Fill the gap and trace digits',
  colour: '#8B5CF6',
  emoji: '🚀',
  worksheetCount: 10,
  generateWorksheet(n, seed) {
    const rng = mulberry32(seed);
    const max = maxNumberFor(n);
    const questions: Question[] = [];
    for (let i = 0; i < QUESTIONS_PER_WORKSHEET; i++) {
      const useTrace = i % 3 === 2;
      if (useTrace) {
        const digit = randInt(rng, 0, 9);
        questions.push({ kind: 'trace-number', digit });
      } else {
        questions.push(buildFillMissing(rng, max));
      }
    }
    return questions;
  },
};
