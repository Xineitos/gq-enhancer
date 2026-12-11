import type { Subject } from "@/lib/topics/data";
import { learningPaths, type PathId } from "@/lib/paths/data";

export interface SubjectMeta {
  id: Subject;
  label: string;
  /** GQ Learning Path subjects live under /learning-paths until they are verified and promoted. */
  learningPath: boolean;
  /** Where "back" links go for this subject. */
  sectionHref: string;
  sectionLabel: string;
  // Full Tailwind class strings so the compiler can see them.
  text: string;
  badge: string;
  pill: string;
}

type Colors = Pick<SubjectMeta, "text" | "badge" | "pill">;

// Monochrome design: every course shares one neutral look (theme tokens adapt to dark mode).
const NEUTRAL: Colors = { text: "text-ink", badge: "bg-subtle border-line", pill: "bg-tint" };
const PATH_COLORS: Record<PathId, Colors> = Object.fromEntries(learningPaths.map((p) => [p.id, NEUTRAL])) as Record<PathId, Colors>;

const pathMetas = Object.fromEntries(
  learningPaths.map((p) => [
    p.id,
    {
      id: p.id,
      label: p.label,
      learningPath: true,
      sectionHref: `/learning-paths?path=${p.id}`,
      sectionLabel: "Learning Paths",
      ...PATH_COLORS[p.id],
    } satisfies SubjectMeta,
  ])
) as Record<PathId, SubjectMeta>;

export const SUBJECTS: Record<Subject, SubjectMeta> = {
  javascript: {
    id: "javascript",
    label: "JavaScript",
    learningPath: false,
    sectionHref: "/learning-paths?path=ui-engineer",
    sectionLabel: "GQ Learning Paths",
    ...NEUTRAL,
  },
  react: {
    id: "react",
    label: "React",
    learningPath: false,
    sectionHref: "/learning-paths?path=ui-engineer",
    sectionLabel: "GQ Learning Paths",
    ...NEUTRAL,
  },
  ...pathMetas,
};

export function getSubjectMeta(subject: string): SubjectMeta | undefined {
  return SUBJECTS[subject as Subject];
}
