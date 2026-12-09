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
  "dotnet-engineer": { text: "text-violet-700 dark:text-violet-300", badge: "bg-violet-50 dark:bg-violet-400/10 border-violet-200 dark:border-violet-400/25", pill: "bg-violet-100 dark:bg-violet-400/15" },
  "data-engineer": { text: "text-sky-700 dark:text-sky-300", badge: "bg-sky-50 dark:bg-sky-400/10 border-sky-200 dark:border-sky-400/25", pill: "bg-sky-100 dark:bg-sky-400/15" },
  "data-engineer-aws": { text: "text-orange-700 dark:text-orange-300", badge: "bg-orange-50 dark:bg-orange-400/10 border-orange-200 dark:border-orange-400/25", pill: "bg-orange-100 dark:bg-orange-400/15" },
  "full-stack-engineer": { text: "text-blue-700 dark:text-blue-300", badge: "bg-blue-50 dark:bg-blue-400/10 border-blue-200 dark:border-blue-400/25", pill: "bg-blue-100 dark:bg-blue-400/15" },
  "java-engineer": { text: "text-rose-700 dark:text-rose-300", badge: "bg-rose-50 dark:bg-rose-400/10 border-rose-200 dark:border-rose-400/25", pill: "bg-rose-100 dark:bg-rose-400/15" },
  sdet: { text: "text-lime-700 dark:text-lime-300", badge: "bg-lime-50 dark:bg-lime-400/10 border-lime-200 dark:border-lime-400/25", pill: "bg-lime-100 dark:bg-lime-400/15" },
  "sql-server-dba": { text: "text-emerald-700 dark:text-emerald-300", badge: "bg-emerald-50 dark:bg-emerald-400/10 border-emerald-200 dark:border-emerald-400/25", pill: "bg-emerald-100 dark:bg-emerald-400/15" },
  "technical-project-manager": { text: "text-fuchsia-700 dark:text-fuchsia-300", badge: "bg-fuchsia-50 dark:bg-fuchsia-400/10 border-fuchsia-200 dark:border-fuchsia-400/25", pill: "bg-fuchsia-100 dark:bg-fuchsia-400/15" },
  "ui-engineer": { text: "text-pink-700 dark:text-pink-300", badge: "bg-pink-50 dark:bg-pink-400/10 border-pink-200 dark:border-pink-400/25", pill: "bg-pink-100 dark:bg-pink-400/15" },
  "jmeter-performance": { text: "text-teal-700 dark:text-teal-300", badge: "bg-teal-50 dark:bg-teal-400/10 border-teal-200 dark:border-teal-400/25", pill: "bg-teal-100 dark:bg-teal-400/15" },
  "datadog-observability": { text: "text-purple-700 dark:text-purple-300", badge: "bg-purple-50 dark:bg-purple-400/10 border-purple-200 dark:border-purple-400/25", pill: "bg-purple-100 dark:bg-purple-400/15" },
  "messaging-queues": { text: "text-amber-700 dark:text-amber-300", badge: "bg-amber-50 dark:bg-amber-400/10 border-amber-200 dark:border-amber-400/25", pill: "bg-amber-100 dark:bg-amber-400/15" },
  "fintech-banking": { text: "text-green-700 dark:text-green-300", badge: "bg-green-50 dark:bg-green-400/10 border-green-200 dark:border-green-400/25", pill: "bg-green-100 dark:bg-green-400/15" },
  "sdlc-delivery": { text: "text-indigo-700 dark:text-indigo-300", badge: "bg-indigo-50 dark:bg-indigo-400/10 border-indigo-200 dark:border-indigo-400/25", pill: "bg-indigo-100 dark:bg-indigo-400/15" },
};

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
    text: "text-yellow-700 dark:text-yellow-300",
    badge: "bg-yellow-50 dark:bg-yellow-400/10 border-yellow-200 dark:border-yellow-400/25",
    pill: "bg-yellow-100 dark:bg-yellow-400/15",
  },
  react: {
    id: "react",
    label: "React",
    learningPath: false,
    sectionHref: "/learning-paths?path=ui-engineer",
    sectionLabel: "GQ Learning Paths",
    text: "text-cyan-700 dark:text-cyan-300",
    badge: "bg-cyan-50 dark:bg-cyan-400/10 border-cyan-200 dark:border-cyan-400/25",
    pill: "bg-cyan-100 dark:bg-cyan-400/15",
  },
  ...pathMetas,
};

export function getSubjectMeta(subject: string): SubjectMeta | undefined {
  return SUBJECTS[subject as Subject];
}
