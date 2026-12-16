// Pure pool logic — no database access, so it can be reasoned about and tested on its own.

import type { ReviewTarget } from "@/lib/lessons/review-href";

export const QUESTIONS_PER_TEST = 10;

/** Pools upgraded to 75+ active questions give 15-question tests — still 5 tests per pool. */
export const LARGE_POOL = 75;
export const LARGE_TEST = 15;

/** Questions per topic test for a pool of this many active questions. */
export function testSizeFor(poolSize: number): number {
  return poolSize >= LARGE_POOL ? LARGE_TEST : QUESTIONS_PER_TEST;
}

/** A question as stored in pool_questions. */
export interface PoolQuestionRow {
  id: string;
  question: string;
  code: string | null;
  options: string[];
  correct: number;
  explanation: string;
  subject: string;
  topic_slug: string;
  /** Lesson section heading the question covers */
  section?: string | null;
}

/** A question as sent to the browser while answering — no correct answer, no explanation. */
export interface ClientQuestion {
  id: string;
  question: string;
  code?: string;
  options: string[]; // in the shuffled order the student sees
  /** Master tests: which topic the question belongs to */
  topic?: { subject: string; slug: string; title: string };
}

/** A question after submitting — shown-order indexes plus the explanation. */
export interface GradedQuestion extends ClientQuestion {
  correct: number; // index in the shown order
  chosen: number;  // index in the shown order
  explanation: string;
  /** Where to review it in the lesson ("Review this" on a wrong answer) */
  review?: ReviewTarget;
}

export type RandomInt = (maxExclusive: number) => number;

const defaultRandom: RandomInt = (max) => Math.floor(Math.random() * max);

/** Fisher–Yates shuffle (returns a new array). */
export function shuffle<T>(items: readonly T[], random: RandomInt = defaultRandom): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = random(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * The questions a student can still be given for a topic:
 * (pool ∪ extras) − already taken − blocked.
 */
export function availableQuestionIds(opts: {
  pool: readonly string[];
  extras: readonly string[];
  taken: readonly string[];
  blocked: readonly string[];
}): string[] {
  const exclude = new Set([...opts.taken, ...opts.blocked]);
  const seen = new Set<string>();
  const out: string[] = [];
  for (const id of [...opts.pool, ...opts.extras]) {
    if (!exclude.has(id) && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

/** Draw a test: `size` random questions, or null if fewer than that remain (pool finished). */
export function drawTest(available: readonly string[], size: number = QUESTIONS_PER_TEST, random: RandomInt = defaultRandom): string[] | null {
  if (available.length < size) return null;
  return shuffle(available, random).slice(0, size);
}

/** A shuffled display order for a question's options: shownOrder[shownIndex] = originalIndex. */
export function optionOrder(optionCount: number, random: RandomInt = defaultRandom): number[] {
  return shuffle(
    Array.from({ length: optionCount }, (_, i) => i),
    random
  );
}

/** Build the browser-safe version of a question in its shuffled order. */
export function toClientQuestion(q: PoolQuestionRow, order: number[]): ClientQuestion {
  return {
    id: q.id,
    question: q.question,
    code: q.code ?? undefined,
    options: order.map((original) => q.options[original]),
  };
}

/** Grade one question. `chosenShown` is the index the student picked in the shown order. */
export function gradeQuestion(q: PoolQuestionRow, order: number[], chosenShown: number): GradedQuestion {
  return {
    ...toClientQuestion(q, order),
    correct: order.indexOf(q.correct),
    chosen: chosenShown,
    explanation: q.explanation,
  };
}
