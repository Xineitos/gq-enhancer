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
  "dotnet-engineer": { text: "text-violet-400", badge: "bg-violet-400/10 border-violet-400/20", pill: "bg-violet-400/10" },
  "construction-safe-housing": { text: "text-amber-400", badge: "bg-amber-400/10 border-amber-400/20", pill: "bg-amber-400/10" },
  "data-engineer": { text: "text-sky-400", badge: "bg-sky-400/10 border-sky-400/20", pill: "bg-sky-400/10" },
  "data-engineer-aws": { text: "text-orange-400", badge: "bg-orange-400/10 border-orange-400/20", pill: "bg-orange-400/10" },
  "full-stack-engineer": { text: "text-blue-400", badge: "bg-blue-400/10 border-blue-400/20", pill: "bg-blue-400/10" },
  "java-engineer": { text: "text-rose-400", badge: "bg-rose-400/10 border-rose-400/20", pill: "bg-rose-400/10" },
  sdet: { text: "text-lime-400", badge: "bg-lime-400/10 border-lime-400/20", pill: "bg-lime-400/10" },
  "sql-server-dba": { text: "text-emerald-400", badge: "bg-emerald-400/10 border-emerald-400/20", pill: "bg-emerald-400/10" },
  "technical-operations-management": { text: "text-teal-400", badge: "bg-teal-400/10 border-teal-400/20", pill: "bg-teal-400/10" },
  "technical-project-manager": { text: "text-fuchsia-400", badge: "bg-fuchsia-400/10 border-fuchsia-400/20", pill: "bg-fuchsia-400/10" },
  "ui-engineer": { text: "text-pink-400", badge: "bg-pink-400/10 border-pink-400/20", pill: "bg-pink-400/10" },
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
    text: "text-yellow-400",
    badge: "bg-yellow-400/10 border-yellow-400/20",
    pill: "bg-yellow-400/10",
  },
  react: {
    id: "react",
    label: "React",
    learningPath: false,
    sectionHref: "/learning-paths?path=ui-engineer",
    sectionLabel: "GQ Learning Paths",
    text: "text-cyan-400",
    badge: "bg-cyan-400/10 border-cyan-400/20",
    pill: "bg-cyan-400/10",
  },
  ...pathMetas,
};

export function getSubjectMeta(subject: string): SubjectMeta | undefined {
  return SUBJECTS[subject as Subject];
}
