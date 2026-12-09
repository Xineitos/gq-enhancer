// Topic card shared by the Learning Paths page and custom master paths.
import Link from "next/link";
import type { SubjectMeta } from "@/lib/subjects";
import { hasRealLesson } from "@/lib/lessons";
import type { Attempts } from "@/lib/pools/remaining";

/** best score % per "subject/slug", from the student's saved topic test results */
export type BestScores = Map<string, number>;

export function ScoreBadge({ pct }: { pct: number | undefined }) {
  if (pct === undefined) return null;
  const color = pct === 100 ? "text-success" : pct >= 80 ? "text-warning" : "text-danger";
  return <span className={`text-xs font-semibold ${color}`}>Best {pct}%</span>;
}

export function TopicCard({
  href,
  title,
  body,
  status,
  notCovered,
  best,
  meta,
  attempts,
}: {
  href: string;
  title: string;
  body: React.ReactNode;
  /** ready = full lesson + tests; lesson = real lesson, placeholder tests; skeleton = placeholders */
  status: "ready" | "lesson" | "skeleton";
  notCovered?: boolean;
  best: number | undefined;
  meta: SubjectMeta;
  /** Topic tests left for this student (from pool usage) */
  attempts?: Attempts;
}) {
  return (
    <Link
      href={href}
      className="bg-panel border border-line hover:border-primary/40 rounded-card p-5 transition-all group flex flex-col"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-ink font-semibold text-sm group-hover:text-primary transition-colors">{title}</h4>
        <span className="text-ink-soft group-hover:text-ink-muted transition-colors text-xs">→</span>
      </div>
      <p className="text-ink-muted text-xs leading-relaxed">{body}</p>
      <div className="mt-auto pt-3">
        <div className="flex items-center gap-3 text-xs text-ink-muted">
          <span>Lesson</span>
          <span>·</span>
          <span>Test</span>
          <span className="ml-auto flex items-center gap-2">
            {attempts && (
              <span className={attempts.left === 0 ? "text-ink-soft" : "text-ink-muted"}>
                {attempts.left} of {attempts.total} tests left
              </span>
            )}
            <ScoreBadge pct={best} />
            {status === "ready" ? (
              <span className="text-success">Ready</span>
            ) : status === "lesson" ? (
              <span className="text-sky-700 dark:text-sky-300">Lesson ready</span>
            ) : (
              <span className={`${meta.text} opacity-70`}>Skeleton</span>
            )}
          </span>
        </div>
        {notCovered && <p className="mt-2 text-[11px] text-danger">Not covered in the GQ as yet</p>}
      </div>
    </Link>
  );
}

/** ready = the topic has its lesson and topic test; skeleton = placeholders for now */
export function topicStatus(subject: string, slug: string): "ready" | "lesson" | "skeleton" {
  if (subject === "javascript" || subject === "react") return "ready";
  return hasRealLesson(subject, slug) ? "ready" : "skeleton";
}
