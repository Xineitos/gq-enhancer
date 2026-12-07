export type { TestQuestion, TopicTestSet } from "./types";
export { javascriptTests } from "./javascript";
export { reactTests } from "./react";

import { javascriptTests } from "./javascript";
import { reactTests } from "./react";
import { pathTests } from "@/lib/paths/skeleton";
import type { TopicTestSet } from "./types";

const testsBySubject: Record<string, TopicTestSet[]> = {
  javascript: javascriptTests,
  react: reactTests,
  ...pathTests,
};

export function getTestBySlug(subject: string, slug: string): TopicTestSet | undefined {
  return testsBySubject[subject]?.find((t) => t.slug === slug);
}
