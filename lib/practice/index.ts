export type { PracticeQuestion, PracticeSet } from "./types";
export { javascriptPractice } from "./javascript";
export { reactPractice } from "./react";

import { javascriptPractice } from "./javascript";
import { reactPractice } from "./react";
import { pathPractice } from "@/lib/paths/skeleton";
import type { PracticeSet } from "./types";

const practiceBySubject: Record<string, PracticeSet[]> = {
  javascript: javascriptPractice,
  react: reactPractice,
  ...pathPractice,
};

export function getPracticeBySlug(subject: string, slug: string): PracticeSet | undefined {
  return practiceBySubject[subject]?.find((p) => p.slug === slug);
}
