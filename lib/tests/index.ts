export type { TestQuestion, TopicTestSet } from "./types";
export { javascriptTests } from "./javascript";
export { reactTests } from "./react";

import { javascriptTests } from "./javascript";
import { reactTests } from "./react";
import type { TopicTestSet } from "./types";

export function getTestBySlug(subject: string, slug: string): TopicTestSet | undefined {
  const list = subject === "javascript" ? javascriptTests : reactTests;
  return list.find((t) => t.slug === slug);
}
