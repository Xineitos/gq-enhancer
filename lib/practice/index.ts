export type { PracticeQuestion, PracticeSet } from "./types";
export { javascriptPractice } from "./javascript";
export { reactPractice } from "./react";

import { javascriptPractice } from "./javascript";
import { reactPractice } from "./react";
import { previewPractice } from "@/lib/preview/skeleton";
import type { PracticeSet } from "./types";

const practiceBySubject: Record<string, PracticeSet[]> = {
  javascript: javascriptPractice,
  react: reactPractice,
  "data-engineer-aws": previewPractice("data-engineer-aws"),
  java: previewPractice("java"),
  sql: previewPractice("sql"),
};

export function getPracticeBySlug(subject: string, slug: string): PracticeSet | undefined {
  return practiceBySubject[subject]?.find((p) => p.slug === slug);
}
