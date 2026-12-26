// Topic card shared by the Learning Paths page and custom master paths.
import Link from "next/link";
import type { SubjectMeta } from "@/lib/subjects";
import { hasRealLesson } from "@/lib/lessons";
import type { Attempts } from "@/lib/pools/remaining";
import type { TopicProgress } from "@/lib/pools/progress";

/**
 * Where a student is on one topic — the one rule for a topic card's label and for the counts on the
 * domain / area card it sits under (from topicProgress in lib/pools/progress.ts, keyed "subject/slug"):
 *   done     — at 100%
 *   review   — missed in a master test and not back at 100% since (even with no topic test taken)
 *   progress — a topic test taken, below 100%
 *   new      — not started
 */
export type TopicState = "done" | "review" | "progress" | "new";

export function topicState(p: TopicProgress | undefined): TopicState {
  if (!p) return "new";
  if (p.mastered) return "done";
  if (p.missed) return "review";
  return p.tried ? "progress" : "new";
}

/** Per-state counts for a list of "subject/slug" keys (a domain or area card's topics). */
export function topicStateCounts(keys: string[], progress: Map<string, TopicProgress>): Record<TopicState, number> {
  const out: Record<TopicState, number> = { done: 0, review: 0, progress: 0, new: 0 };
  for (const k of keys) out[topicState(progress.get(k))]++;
  return out;
}

export function ScoreBadge({ pct }: { pct: number | undefined }) {
  if (pct === undefined) return null;
  const color = pct === 100 ? "text-perfect" : pct >= 80 ? "text-success" : pct >= 60 ? "text-warning" : "text-danger";
  return <span className={`text-xs font-semibold ${color}`}>Best {pct}%</span>;
}

export function TopicCard({
  href,
  title,
  body,
  status,
  notCovered,
  progress,
  meta,
  attempts,
  pop,
  seq,
}: {
  href: string;
  title: string;
  body: React.ReactNode;
  /** ready = full lesson + tests; lesson = real lesson, placeholder tests; skeleton = placeholders */
  status: "ready" | "lesson" | "skeleton";
  notCovered?: boolean;
  /** The student's progress on this topic (topicProgress entry); undefined = not started */
  progress: TopicProgress | undefined;
  meta: SubjectMeta;
  /** Topic tests left for this student (from pool usage) */
  attempts?: Attempts;
  /** Position on the page, for the one-by-one pop-in (.tile-pop) */
  pop?: number;
  /** Study-order position, shown as a numbered badge. */
  seq?: { step: number; index: number; count: number };
}) {
  const state = topicState(progress);
  const best = progress?.best;
  return (
    <div
      className={`relative ${pop === undefined ? "" : "tile-pop"}`}
      style={pop === undefined ? undefined : { animationDelay: `${120 + pop * 60}ms` }}
    >
      <Link
        href={href}
        className="group relative h-full flex flex-col rounded-card border border-line bg-panel p-5 transition-all hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-sm"
      >
        <div className="relative flex items-start justify-between gap-3">
          {seq ? (
            <span className={`w-9 h-9 shrink-0 rounded-full border inline-flex items-center justify-center text-[13px] font-bold tabular-nums ${meta.badge} ${meta.text}`}>
              {seq.step}
            </span>
          ) : (
            <span />
          )}
          <span className="flex flex-wrap justify-end gap-1.5">
            {best !== undefined && (
              <span className={`text-[11px] font-semibold border rounded-full px-2 py-0.5 ${
                best === 100 ? "text-perfect border-perfect/30 bg-perfect-tint" : best >= 80 ? "text-success border-success/30 bg-success-tint" : best >= 60 ? "text-warning border-warning/30 bg-warning-tint" : "text-danger border-danger/30 bg-danger-tint"
              }`}>
                Best {best}%
              </span>
            )}
            {attempts && (
              <span className={`text-[11px] border border-line bg-panel rounded-full px-2 py-0.5 ${attempts.left === 0 ? "text-ink-soft" : "text-ink-muted"}`}>
                {attempts.left}/{attempts.total} tests left
              </span>
            )}
          </span>
        </div>
        <h4 className="relative mt-4 text-[15px] font-semibold text-ink break-words">
          {title}
        </h4>
        <p className="relative mt-1.5 text-[12.5px] leading-relaxed text-ink-muted">{body}</p>
        <div className="relative mt-auto pt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px]">
          <span className={state === "done" ? "text-success font-medium" : state === "review" ? "text-danger" : state === "progress" ? "text-warning" : "text-ink-soft"}>
            {state === "done" ? "✓ At 100%" : state === "review" ? "To review" : state === "progress" ? "In progress" : "Not started"}
          </span>
          <span className="text-ink-muted">
            {status === "ready" ? "Lesson · Test" : status === "lesson" ? "Lesson ready" : <span className={`${meta.text} opacity-70`}>Skeleton</span>}
          </span>
        </div>
        {notCovered && <p className="relative mt-2 text-[11px] text-danger">Not covered in the GQ as yet</p>}
      </Link>

    </div>
  );
}

/** ready = the topic has its lesson and topic test; skeleton = lesson and test still to come */
export function topicStatus(subject: string, slug: string): "ready" | "lesson" | "skeleton" {
  if (subject === "javascript" || subject === "react") return "ready";
  return hasRealLesson(subject, slug) ? "ready" : "skeleton";
}
