// Shared pool rules — used by the editor (instant feedback) and the server (final check).

export const MIN_POOL = 50;
export const TEST_SIZE = 10;

export interface QuestionFields {
  question: string;
  code: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
  section: string;
}

export function questionProblems(f: QuestionFields, label: string): string[] {
  const p: string[] = [];
  if (!f.question.trim()) p.push(`${label}: question text is empty`);
  if (f.options.length !== 4 || f.options.some((o) => !o.trim())) p.push(`${label}: all 4 options are required`);
  else if (new Set(f.options.map((o) => o.trim().toLowerCase())).size !== 4) p.push(`${label}: options must be different`);
  if (![0, 1, 2, 3].includes(f.correct)) p.push(`${label}: mark the correct option`);
  if (!f.explanation.trim()) p.push(`${label}: explanation is empty`);
  return p;
}

/** A topic pool must be empty (not started) or at least 50 and a multiple of 10. */
export function poolSizeProblem(size: number): string | null {
  if (size === 0) return null;
  if (size < MIN_POOL) return `The pool would have ${size} questions — it needs at least ${MIN_POOL}. Add questions before removing any.`;
  if (size % TEST_SIZE !== 0) return `The pool would have ${size} questions — it must be a multiple of ${TEST_SIZE} so every test is a full ${TEST_SIZE}.`;
  return null;
}

/** A student's remaining (untaken, unblocked) questions must come in full sets of 10. */
export function studentAvailableProblem(available: number): string | null {
  if (available % TEST_SIZE === 0) return null;
  return `This student would have ${available} questions available — it must be a multiple of ${TEST_SIZE} so every test is a full ${TEST_SIZE}.`;
}

export function duplicateProblems(items: { label: string; question: string; code: string }[]): string[] {
  const seen = new Map<string, string>();
  const p: string[] = [];
  for (const it of items) {
    const key = `${it.question.trim().toLowerCase()}|${it.code.trim()}`;
    const first = seen.get(key);
    if (first) p.push(`${it.label} duplicates ${first}`);
    else seen.set(key, it.label);
  }
  return p;
}
