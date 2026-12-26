import { courses, groupResults, OTHER_COURSE_ID } from "@/lib/admin/course-groups";
import Link from "next/link";
import Collapsible from "@/components/collapsible";
import AreaDrill from "@/components/area-drill";
import type { Attempts } from "@/lib/pools/remaining";
import { resultPathId } from "@/lib/pools/path-topics";
import { topicProgress, type ProgressMasterResult } from "@/lib/pools/progress";

interface Row {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  path_id?: string | null;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

const GRID = "pop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2";

/**
 * Slim topic tile: name and best score, attempts and tests left, then a score bar. Links to the
 * topic's question pool when it has one. best = best since the last master-test miss (else best
 * ever); missed with no score since shows "Missed".
 */
function ProgressTile({ title, best, missed, attempts, left, href }: { title: string; best: number | null; missed?: boolean; attempts: number; left: string | null; href: string | null }) {
  const tone = best === null ? "" : best === 100 ? "text-perfect" : best >= 80 ? "text-success" : best >= 60 ? "text-warning" : "text-danger";
  const bar = best === null ? "" : best === 100 ? "bg-perfect" : best >= 80 ? "bg-success" : best >= 60 ? "bg-warning" : "bg-danger";
  const body = (
    <>
      <span className="flex items-center justify-between gap-3">
        <span className="min-w-0 [overflow-wrap:anywhere] sm:truncate text-[13px] font-semibold text-ink">{title}</span>
        {best !== null ? (
          <span className={`shrink-0 text-[14px] font-bold tabular-nums ${tone}`}>{best}%</span>
        ) : missed ? (
          <span className="shrink-0 text-[12px] font-semibold text-danger">Missed</span>
        ) : (
          <span className="shrink-0 text-[12px] text-ink-soft">Not tried</span>
        )}
      </span>
      <span className="mt-0.5 flex flex-wrap items-center justify-between gap-x-3 text-[11px] text-ink-muted">
        <span>{attempts ? `${attempts} attempt${attempts === 1 ? "" : "s"}` : "No attempts yet"}</span>
        {left && <span className="shrink-0 tabular-nums">{left}</span>}
      </span>
      <span className="mt-2 block h-1 rounded-full bg-tint overflow-hidden">
        {best !== null && <span className={`block h-full ${bar}`} style={{ width: `${Math.max(best, 4)}%` }} />}
      </span>
    </>
  );
  const cls = "block rounded-[14px] border border-line bg-panel px-3.5 pt-2.5 pb-3";
  return href ? (
    <Link href={href} title="Open this topic's question pool" className={`${cls} hover:border-primary/40 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** Per-topic attempts and best score as slim tiles, grouped course → group. Collapsible. */
export default function TopicProgress({
  userId,
  results,
  masterResults,
  testsLeft,
  masterPaths = [],
}: {
  userId: string;
  results: Row[];
  /** Every master result of the student — misses in their latest attempts reset a topic's best */
  masterResults: ProgressMasterResult[];
  /** Paths the student has taken a master test in */
  masterPaths?: string[];
  /** Topic tests left per "subject/slug", from pool usage */
  testsLeft: Map<string, Attempts>;
}) {
  // attempts per "subject/slug"
  const attemptsByKey = new Map<string, Row[]>();
  for (const r of results) {
    const key = `${r.subject}/${r.topic_slug}`;
    attemptsByKey.set(key, [...(attemptsByKey.get(key) ?? []), r]);
  }

  // Missed / at 100% / best per topic — the shared rule (lib/pools/progress.ts), same as the student sees.
  const progress = topicProgress(results, masterResults);

  // Show only the paths the student has worked on: a topic test taken from that path (older results
  // count towards the topic's home path) or one of its master tests. Inside a shown path, shared
  // topics still show their attempts wherever they were taken.
  const activePaths = new Set([...results.map((r) => resultPathId(r)), ...masterPaths]);
  const shown = courses.filter((c) => activePaths.has(c.id));
  const unmapped = groupResults(results).find((c) => c.course.id === OTHER_COURSE_ID);

  return (
    <section>
      <h2 className="text-[15px] font-semibold text-ink mb-3">Topic progress</h2>
      <div className="space-y-6">
        {shown.map((course) => {
          const courseKeys = course.groups.flatMap((g) => g.topics.map((t) => t.key));
          const courseAttempted = courseKeys.filter((k) => attemptsByKey.has(k)).length;
          return (
            <Collapsible
              key={course.id}
              defaultOpen={courseAttempted > 0}
              headerClassName="px-1 py-2 flex-wrap"
              title={<span className={`text-sm font-semibold ${course.text}`}>{course.label}</span>}
              meta={
                <span className="text-xs text-ink-muted">
                  {courseAttempted} / {courseKeys.length} topics attempted
                </span>
              }
            >
              <AreaDrill
                areas={course.groups.map((group) => {
                  const attempted = group.topics.filter((t) => attemptsByKey.has(t.key)).length;
                  return {
                    key: group.name,
                    name: group.name,
                    text: group.text,
                    meta: `${attempted} / ${group.topics.length} attempted`,
                    bar: group.topics.length ? Math.round((attempted / group.topics.length) * 100) : 0,
                    content: (
                      <div className={GRID}>
                        {group.topics.map((t) => {
                          const attempts = attemptsByKey.get(t.key) ?? [];
                          const p = progress.get(t.key);
                          const left = testsLeft.get(t.key);
                          // Topics with a pool open this student's Question Pool tab on that topic.
                          const poolHref = left ? `/admin/users/${userId}?tab=pool&path=${course.id}&subject=${t.subject}&topic=${t.slug}` : null;
                          return (
                            <ProgressTile
                              key={t.key}
                              title={t.title}
                              best={p?.best ?? null}
                              missed={p?.missed}
                              attempts={attempts.length}
                              left={left ? `${left.left} of ${left.total} left` : null}
                              href={poolHref}
                            />
                          );
                        })}
                      </div>
                    ),
                  };
                })}
              />
            </Collapsible>
          );
        })}

        {unmapped && (
          <Collapsible
            defaultOpen
            headerClassName="px-1 py-2"
            title={<span className="text-sm font-semibold text-ink-muted">Other (topics no longer in a course)</span>}
          >
            <div className={`${GRID} pt-1 pb-3`}>
              {unmapped.groups.flatMap((g) =>
                g.topics.map(({ topic, rows }) => (
                  <ProgressTile
                    key={topic.key}
                    title={topic.title}
                    best={progress.get(topic.key)?.best ?? Math.max(...rows.map((r) => pct(r.score, r.total)))}
                    attempts={rows.length}
                    left={null}
                    href={null}
                  />
                ))
              )}
            </div>
          </Collapsible>
        )}
      </div>
    </section>
  );
}
