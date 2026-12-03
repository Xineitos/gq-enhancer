export type { PracticeQuestion, PracticeSet } from "./types";
export { javascriptPractice } from "./javascript";
export { reactPractice } from "./react";

import { javascriptPractice } from "./javascript";
import { reactPractice } from "./react";
import type { PracticeSet } from "./types";

export function getPracticeBySlug(subject: string, slug: string): PracticeSet | undefined {
  const list = subject === "javascript" ? javascriptPractice : reactPractice;
  return list.find((p) => p.slug === slug);
}
