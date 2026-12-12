// Side-panel extras for lessons, one entry per lesson section (same order): key takeaways (left),
// a quick self-check and a common mistake (right), and "Need more context?" explanations under the
// concept card. Anything in backticks is shown as code. The content lives in one JSON file per lesson
// (lib/lessons/extras/data/<subject>/<slug>.json); run `node scripts/build-lesson-extras.mjs` after
// adding files to regenerate the index.
export type { ConceptExtra } from "./extras/types";
export { GENERATED_EXTRAS as LESSON_EXTRAS } from "./extras/generated";
