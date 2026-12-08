import { courses, groupResults, OTHER_COURSE_ID } from "@/lib/admin/course-groups";
import Link from "next/link";
import Collapsible from "@/components/collapsible";
import type { Attempts } from "@/lib/pools/remaining";
import { resultPathId } from "@/lib/pools/path-topics";

interface Row {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  path_id?: string | null;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p >= 80) return "text-green-400";
  if (p >= 60) return "text-yellow-400";
  return "text-red-400";
}

/** Per-topic attempts and best score, grouped course → group → topic. Collapsible. */
export default function TopicProgress({
  userId,
  results,
  testsLeft,
  masterPaths = [],
}: {
  userId: string;
  results: Row[];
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

  // Show only the paths the student has worked on: a topic test taken from that path (older results
  // count towards the topic's home path) or one of its master tests. Inside a shown path, shared
  // topics still show their attempts wherever they were taken.
  const activePaths = new Set([...results.map((r) => resultPathId(r)), ...masterPaths]);
  const shown = courses.filter((c) => activePaths.has(c.id));
  const unmapped = groupResults(results).find((c) => c.course.id === OTHER_COURSE_ID);

  return (
    <section>
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Topic Progress</h2>
      <div className="space-y-6">
        {shown.map((course) => {
          const courseKeys = course.groups.flatMap((g) => g.topics.map((t) => t.key));
          const courseAttempted = courseKeys.filter((k) => attemptsByKey.has(k)).length;
          return (
            <Collapsible
              key={course.id}
              defaultOpen={courseAttempted > 0}
              headerClassName="px-1 py-2"
              title={<span className={`text-sm font-semibold ${course.text}`}>{course.label}</span>}
              meta={
                <span className="text-xs text-gray-500">
                  {courseAttempted} / {courseKeys.length} topics attempted
                </span>
              }
            >
              <div className="space-y-1">
                {course.groups.map((group) => {
                  const attempted = group.topics.filter((t) => attemptsByKey.has(t.key)).length;
                  return (
                    <Collapsible
                      key={group.name}
                      defaultOpen={attempted > 0}
                      headerClassName="pl-4 pr-1 py-2"
                      title={
                        <span className={`text-xs font-semibold uppercase tracking-wider ${group.text}`}>
                          {group.name}
                        </span>
                      }
                      meta={
                        <span className="text-xs text-gray-600">
                          {attempted} / {group.topics.length}
                        </span>
                      }
                    >
                      {group.topics.map((t) => {
                        const attempts = attemptsByKey.get(t.key) ?? [];
                        const bestP = attempts.length > 0 ? Math.max(...attempts.map((r) => pct(r.score, r.total))) : null;
                        // Topics with a pool open this student's Question Pool tab on that topic.
                        const poolHref = testsLeft.has(t.key)
                          ? `/admin/users/${userId}?tab=pool&path=${course.id}&subject=${t.subject}&topic=${t.slug}`
                          : null;
                        const rowClass = `flex items-center justify-between pl-10 pr-1 py-2 border-t border-gray-800/50 ${
                          poolHref ? "hover:bg-gray-800/40 transition-colors outline-none focus-visible:bg-gray-800/40" : ""
                        }`;
                        const content = (
                          <>
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-1.5 h-1.5 rounded-full ${
                                  bestP === null ? "bg-gray-700" : bestP >= 80 ? "bg-green-500" : "bg-orange-500"
                                }`}
                              />
                              <span className="text-sm text-gray-300">{t.title}</span>
                            </div>
                            {/* Fixed-width columns so every row lines up: tests left · attempts · best */}
                            <div className="flex items-center text-xs tabular-nums">
                              <span
                                className={`w-28 text-right ${
                                  testsLeft.get(t.key)?.left === 0 ? "text-gray-600" : "text-gray-500"
                                }`}
                              >
                                {testsLeft.get(t.key)
                                  ? `${testsLeft.get(t.key)!.left} of ${testsLeft.get(t.key)!.total} tests left`
                                  : ""}
                              </span>
                              <span className="w-10 text-right text-gray-600">{bestP !== null ? `${attempts.length}x` : ""}</span>
                              <span className={`w-12 text-right font-semibold ${bestP !== null ? scoreColor(bestP) : "text-gray-700"}`}>
                                {bestP !== null ? `${bestP}%` : "—"}
                              </span>
                            </div>
                          </>
                        );
                        return poolHref ? (
                          <Link key={t.key} href={poolHref} title="Open this topic's question pool" className={rowClass}>
                            {content}
                          </Link>
                        ) : (
                          <div key={t.key} className={rowClass}>
                            {content}
                          </div>
                        );
                      })}
                    </Collapsible>
                  );
                })}
              </div>
            </Collapsible>
          );
        })}

        {unmapped && (
          <Collapsible
            defaultOpen
            headerClassName="px-1 py-2"
            title={<span className="text-sm font-semibold text-gray-400">Other (topics no longer in a course)</span>}
          >
            {unmapped.groups.flatMap((g) =>
              g.topics.map(({ topic, rows }) => {
                const bestP = Math.max(...rows.map((r) => pct(r.score, r.total)));
                return (
                  <div key={topic.key} className="flex items-center justify-between pl-10 pr-1 py-2 border-t border-gray-800/50">
                    <span className="text-sm text-gray-300 capitalize">{topic.title}</span>
                    <span className="flex items-center text-xs tabular-nums">
                      <span className="w-28" />
                      <span className="w-10 text-right text-gray-600">{rows.length}x</span>
                      <span className={`w-12 text-right font-semibold ${scoreColor(bestP)}`}>{bestP}%</span>
                    </span>
                  </div>
                );
              })
            )}
          </Collapsible>
        )}
      </div>
    </section>
  );
}
