export interface ConceptExtra {
  takeaways: string[];
  check: { q: string; a: string };
  watchOut?: string;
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
