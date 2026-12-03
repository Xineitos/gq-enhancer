export type { Lesson, LessonSection } from "./types";
export { javascriptLessons } from "./javascript";
export { reactLessons } from "./react";

import { javascriptLessons } from "./javascript";
import { reactLessons } from "./react";
import type { Lesson } from "./types";

export function getLessonBySlug(subject: string, slug: string): Lesson | undefined {
  const list = subject === "javascript" ? javascriptLessons : reactLessons;
  return list.find((l) => l.slug === slug);
}
