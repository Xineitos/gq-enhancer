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
  /** Bite-size parts: a dense concept split into one idea per part, stepped through one at a time
   *  (replaces the section's paragraph on the card). Each part lights up the code lines it's about and
   *  adds its `note` to "Your notes" (notes leave again when stepping back). A recap of every note and
   *  the runnable code follows the last part; the quick check opens after it. `text`/`why` use the
   *  lesson formatting (`code`, **bold**, context terms are linked). */
  parts?: {
    /** 1–3 words for the step tab, e.g. "Microtasks" */
    tab: string;
    title: string;
    /** The one idea, 1–2 short sentences. */
    text: string;
    /** Optional second line: why it matters / the usual mistake. */
    why?: string;
    /** 1-based lines of the section's `code` this part is about (lit up; the rest fade). */
    lines?: number[];
    /** Small labels next to lines, e.g. [3, "scheduled"]. */
    tags?: [number, string][];
    /** What's in play at this point, e.g. { label: "Microtask queue", items: ["D"] } (empty = nothing). */
    state?: { label: string; items: string[] }[];
    /** One-line takeaway added to "Your notes" and the recap. */
    note: string;
  }[];
  /** "Walk me through it": the concept's code block, one step at a time. Each step highlights a line
   *  (1-based, in the section's own `code`), says in plain words what happens, and shows the state at
   *  that moment (`state`: label/value pairs such as ["Call stack", "a → b"]) and the output so far. */
  walkthrough?: {
    steps: {
      line: number;
      text: string;
      state?: [string, string][];
      /** Everything printed so far (cumulative). */
      output?: string[];
    }[];
  };
  /** "Real-life examples": 2–3 everyday situations where this concept is the natural tool, each a short
   *  story (where you are, what you need), a small runnable snippet, and one line on why the concept
   *  helps there. Same formatting as `explain` (paragraphs, lists, `code`, **bold**). */
  examples?: {
    /** 2–5 words, e.g. "Reading an API response" */
    title: string;
    /** "In real life": an everyday, non-technical situation (ordering a coffee, handing out medals),
     *  1–3 short sentences. The code then acts out THIS story, using its names. */
    scenario: string;
    /** Old format only (a separate comparison); not shown. */
    analogy?: string;
    /** A small snippet showing the concept in that situation (console output in comments)… */
    code?: string;
    /** …or, for lessons without code, a short worked walk-through (numbers, steps, a message, a
     *  timeline) in the same formatting as `explain`. Every example has one of the two. */
    detail?: string;
    /** "How it connects": 1–2 sentences mapping the story onto the code (which value is which part
     *  of the story, what the concept did). No new scenarios or unrelated APIs. */
    why: string;
  }[];
  /** "Challenge me": 3 short buggy snippets about this concept to fix. The student's console output
   *  must match `expected` exactly (one string per console.log line, formatted like the runner:
   *  arrays as `[ 1, 2 ]`, objects as `{ a: 1 }`) with no errors. JavaScript only for now. */
  challenges?: {
    /** Omitted = JavaScript. "python" runs in Pyodide; "react" renders <App /> (or the last
     *  component) in the preview frame and checks what it logs on mount. */
    lang?: "python" | "react";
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
