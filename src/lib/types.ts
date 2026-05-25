export type LevelId = '7A' | '6A' | '5A' | '4A' | '3A' | '2A';

export const LEVEL_ORDER: LevelId[] = ['7A', '6A', '5A', '4A', '3A', '2A'];

export type Question =
  | { kind: 'tap-in-order'; numbers: number[] }
  | { kind: 'find-number'; target: number; grid: number[] }
  | { kind: 'tap-swap'; sequence: number[] }
  | {
      kind: 'fill-missing';
      sequence: (number | null)[];
      choices: number[];
      answer: number[];
    }
  | { kind: 'trace-number'; digit: number }
  | {
      kind: 'add';
      a: number;
      b: number;
      choices: number[];
      showDots: boolean;
    };

export type QuestionKind = Question['kind'];

export interface LevelDefinition {
  id: LevelId;
  title: string;
  subtitle: string;
  colour: string;
  emoji: string;
  worksheetCount: number;
  generateWorksheet: (worksheetNumber: number, seed: number) => Question[];
}

export interface WorksheetResult {
  attempts: number;
  bestScore: number;
  lastPlayed: number;
}

export interface Sticker {
  id: string;
  emoji: string;
  levelId: LevelId;
  earnedAt: number;
}

export interface SaveState {
  version: 1;
  unlockedLevels: LevelId[];
  worksheetResults: Partial<Record<LevelId, Record<number, WorksheetResult>>>;
  stickers: Sticker[];
}

export const QUESTIONS_PER_WORKSHEET = 10;
export const PASS_THRESHOLD = 8;
export const WORKSHEETS_TO_COMPLETE_LEVEL = 8;
