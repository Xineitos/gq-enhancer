import type { Subject } from "@/lib/topics/data";

export interface SubjectMeta {
  id: Subject;
  label: string;
  /** Preview subjects live under /preview until they are verified and promoted. */
  preview: boolean;
  /** Where "back to topics" links go for this subject. */
  sectionHref: string;
  sectionLabel: string;
  // Full Tailwind class strings so the compiler can see them.
  text: string;
  badge: string;
  pill: string;
}

export const SUBJECTS: Record<Subject, SubjectMeta> = {
  javascript: {
    id: "javascript",
    label: "JavaScript",
    preview: false,
    sectionHref: "/topics",
    sectionLabel: "Topics",
    text: "text-yellow-400",
    badge: "bg-yellow-400/10 border-yellow-400/20",
    pill: "bg-yellow-400/10",
  },
  react: {
    id: "react",
    label: "React",
    preview: false,
    sectionHref: "/topics",
    sectionLabel: "Topics",
    text: "text-cyan-400",
    badge: "bg-cyan-400/10 border-cyan-400/20",
    pill: "bg-cyan-400/10",
  },
  "data-engineer-aws": {
    id: "data-engineer-aws",
    label: "Data Engineer – AWS",
    preview: true,
    sectionHref: "/preview",
    sectionLabel: "Preview",
    text: "text-orange-400",
    badge: "bg-orange-400/10 border-orange-400/20",
    pill: "bg-orange-400/10",
  },
  java: {
    id: "java",
    label: "Java",
    preview: true,
    sectionHref: "/preview",
    sectionLabel: "Preview",
    text: "text-rose-400",
    badge: "bg-rose-400/10 border-rose-400/20",
    pill: "bg-rose-400/10",
  },
  sql: {
    id: "sql",
    label: "SQL",
    preview: true,
    sectionHref: "/preview",
    sectionLabel: "Preview",
    text: "text-emerald-400",
    badge: "bg-emerald-400/10 border-emerald-400/20",
    pill: "bg-emerald-400/10",
  },
};

export function getSubjectMeta(subject: string): SubjectMeta | undefined {
  return SUBJECTS[subject as Subject];
}

export const previewSubjects: SubjectMeta[] = Object.values(SUBJECTS).filter((s) => s.preview);
