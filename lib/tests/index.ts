export type { TestQuestion, TopicTestSet } from "./types";
export { javascriptTests } from "./javascript";
export { reactTests } from "./react";

import { javascriptTests } from "./javascript";
import { reactTests } from "./react";
import { previewTests } from "@/lib/preview/skeleton";
import type { TopicTestSet } from "./types";

const testsBySubject: Record<string, TopicTestSet[]> = {
  javascript: javascriptTests,
  react: reactTests,
  "data-engineer-aws": previewTests("data-engineer-aws"),
  java: previewTests("java"),
  sql: previewTests("sql"),
};

export function getTestBySlug(subject: string, slug: string): TopicTestSet | undefined {
  return testsBySubject[subject]?.find((t) => t.slug === slug);
}
