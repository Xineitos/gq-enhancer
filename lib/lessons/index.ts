export type { Lesson, LessonSection } from "./types";
export { javascriptLessons } from "./javascript";
export { reactLessons } from "./react";

import { javascriptLessons } from "./javascript";
import { reactLessons } from "./react";
import { previewLessons } from "@/lib/preview/skeleton";
import type { Lesson } from "./types";

const lessonsBySubject: Record<string, Lesson[]> = {
  javascript: javascriptLessons,
  react: reactLessons,
  "data-engineer-aws": previewLessons("data-engineer-aws"),
  java: previewLessons("java"),
  sql: previewLessons("sql"),
};

export function getLessonBySlug(subject: string, slug: string): Lesson | undefined {
  return lessonsBySubject[subject]?.find((l) => l.slug === slug);
}
