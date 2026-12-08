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

const PATH_COLORS: Record<PathId, Colors> = {
  "dotnet-engineer": { text: "text-violet-700", badge: "bg-violet-50 border-violet-200", pill: "bg-violet-100" },
  "data-engineer": { text: "text-sky-700", badge: "bg-sky-50 border-sky-200", pill: "bg-sky-100" },
  "data-engineer-aws": { text: "text-orange-700", badge: "bg-orange-50 border-orange-200", pill: "bg-orange-100" },
  "full-stack-engineer": { text: "text-blue-700", badge: "bg-blue-50 border-blue-200", pill: "bg-blue-100" },
  "java-engineer": { text: "text-rose-700", badge: "bg-rose-50 border-rose-200", pill: "bg-rose-100" },
  sdet: { text: "text-lime-700", badge: "bg-lime-50 border-lime-200", pill: "bg-lime-100" },
  "sql-server-dba": { text: "text-emerald-700", badge: "bg-emerald-50 border-emerald-200", pill: "bg-emerald-100" },
  "technical-project-manager": { text: "text-fuchsia-700", badge: "bg-fuchsia-50 border-fuchsia-200", pill: "bg-fuchsia-100" },
  "ui-engineer": { text: "text-pink-700", badge: "bg-pink-50 border-pink-200", pill: "bg-pink-100" },
};

const pathMetas = Object.fromEntries(
  learningPaths.map((p) => [
    p.id,
    {
      id: p.id,
      label: p.label,
      learningPath: true,
      sectionHref: `/learning-paths?path=${p.id}`,
      sectionLabel: "GQ Learning Paths",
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
    text: "text-yellow-700",
    badge: "bg-yellow-50 border-yellow-200",
    pill: "bg-yellow-100",
  },
  react: {
    id: "react",
    label: "React",
    learningPath: false,
    sectionHref: "/learning-paths?path=ui-engineer",
    sectionLabel: "GQ Learning Paths",
    text: "text-cyan-700",
    badge: "bg-cyan-50 border-cyan-200",
    pill: "bg-cyan-100",
  },
  ...pathMetas,
};

export function getSubjectMeta(subject: string): SubjectMeta | undefined {
  return SUBJECTS[subject as Subject];
}
