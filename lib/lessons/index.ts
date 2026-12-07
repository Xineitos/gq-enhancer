export type { Lesson, LessonSection } from "./types";
export { javascriptLessons } from "./javascript";
export { reactLessons } from "./react";

import { javascriptLessons } from "./javascript";
import { reactLessons } from "./react";
import { pathLessons } from "@/lib/paths/skeleton";
import { realPathLessons } from "./paths";
export { hasRealLesson } from "./paths";
import type { Lesson } from "./types";

const lessonsBySubject: Record<string, Lesson[]> = {
  javascript: javascriptLessons,
  react: reactLessons,
  ...pathLessons,
};

export function getLessonBySlug(subject: string, slug: string): Lesson | undefined {
  // Real path lessons take precedence over skeleton placeholders.
  return (
    realPathLessons[subject]?.find((l) => l.slug === slug) ??
    lessonsBySubject[subject]?.find((l) => l.slug === slug)
  );
}
