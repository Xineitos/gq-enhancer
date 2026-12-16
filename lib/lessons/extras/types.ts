export interface ConceptExtra {
  takeaways: string[];
  /** Single tap-to-reveal check; shown only when the section has no `checks` yet. */
  check: { q: string; a: string };
  /** Quick check: 5 multiple-choice questions, answered one at a time; every answer shows the right
   *  option and why. Vary which option is right. `code` in backticks works in all fields.
   *  Not for the "Why should you know this?" intro: it shows "What you'll learn" instead. */
  checks?: {
    q: string;
    /** Exactly 4 options */
    options: [string, string, string, string];
    /** Index (0–3) of the right option */
    correct: 0 | 1 | 2 | 3;
    /** Why the right answer is right (and, where useful, why the tempting wrong one isn't) */
    why: string;
  }[];
  watchOut?: string;
  /** "Challenge me": 3 short buggy snippets about this concept to fix. The student's console output
   *  must match `expected` exactly (one string per console.log line, formatted like the runner:
   *  arrays as `[ 1, 2 ]`, objects as `{ a: 1 }`) with no errors. JavaScript only for now. */
  challenges?: {
    title: string;
    /** What the code should do, in a sentence or two (backticks for code). */
    task: string;
    /** The buggy code shown in the editor (3–8 lines). */
    code: string;
    expected: string[];
    hint: string;
    /** A fixed version, shown on request. */
    solution: string;
    /** Why the bug happened — the concept, in a sentence or two. Shown once solved or revealed. */
    explain: string;
  }[];
  /** "Need more context?": beginner explanations of terms the section uses but doesn't explain. */
  context?: {
    term: string;
    /** Plain-English explanation. Formatting: a blank line starts a new paragraph, lines starting
     *  "- " are a bullet list, "1. " a numbered list, `code` in backticks, **bold** for key words. */
    explain: string;
    /** Optional everyday comparison shown as "In real life" (same formatting as explain). */
    analogy?: string;
    /** A code example (preferred for code topics; runnable ones get a Run button) … */
    code?: string;
    /** … or a short worked example in words, for non-code topics. Every item needs one of the two. */
    example?: string;
  }[];
}
