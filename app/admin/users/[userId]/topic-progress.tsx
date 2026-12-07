import { courses, groupResults, OTHER_COURSE_ID } from "@/lib/admin/course-groups";

interface Row {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p >= 80) return "text-green-400";
  if (p >= 60) return "text-yellow-400";
  return "text-red-400";
}

// Named groups so a nested <details> chevron only reacts to its own open state.
const CHEVRON = {
  course: "text-gray-600 text-xs transition-transform group-open/course:rotate-90",
  group: "text-gray-600 text-xs transition-transform group-open/group:rotate-90",
};

function Chevron({ level }: { level: keyof typeof CHEVRON }) {
  return (
    <span className={CHEVRON[level]} aria-hidden>
      ▶
    </span>
  );
}

/** Per-topic attempts and best score, grouped course → group → topic. Collapsible. */
export default function TopicProgress({ results }: { results: Row[] }) {
  // attempts per "subject/slug"
  const attemptsByKey = new Map<string, Row[]>();
  for (const r of results) {
    const key = `${r.subject}/${r.topic_slug}`;
    attemptsByKey.set(key, [...(attemptsByKey.get(key) ?? []), r]);
  }

  // Show UI Engineer always, plus any course the student has attempted.
  const attemptedCourses = new Set(groupResults(results).map((c) => c.course.id));
  const shown = courses.filter((c, i) => i === 0 || attemptedCourses.has(c.id));
  const unmapped = groupResults(results).find((c) => c.course.id === OTHER_COURSE_ID);

  return (
    <section>
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Topic Progress</h2>
      <div className="space-y-3">
        {shown.map((course) => {
          const courseKeys = course.groups.flatMap((g) => g.topics.map((t) => t.key));
          const courseAttempted = courseKeys.filter((k) => attemptsByKey.has(k)).length;
          return (
            <details
              key={course.id}
              open={courseAttempted > 0}
              className="group/course rounded-2xl border border-gray-800 bg-gray-900/40 overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-3 px-5 py-3 cursor-pointer list-none hover:bg-gray-800/40 transition-colors">
                <span className="flex items-center gap-3">
                  <Chevron level="course" />
                  <span className={`text-sm font-semibold ${course.text}`}>{course.label}</span>
                </span>
                <span className="text-xs text-gray-500">
                  {courseAttempted} / {courseKeys.length} topics attempted
                </span>
              </summary>

              <div className="px-3 pb-3 space-y-2">
                {course.groups.map((group) => {
                  const attempted = group.topics.filter((t) => attemptsByKey.has(t.key)).length;
                  return (
                    <details
                      key={group.name}
                      open={attempted > 0}
                      className="group/group rounded-xl border border-gray-800 overflow-hidden"
                    >
                      <summary className="flex items-center justify-between gap-3 px-4 py-2.5 cursor-pointer list-none bg-gray-900 hover:bg-gray-800/60 transition-colors">
                        <span className="flex items-center gap-3">
                          <Chevron level="group" />
                          <span className={`text-xs font-semibold uppercase tracking-wider ${group.text}`}>
                            {group.name}
                          </span>
                        </span>
                        <span className="text-xs text-gray-600">
                          {attempted} / {group.topics.length}
                        </span>
                      </summary>
                      {group.topics.map((t) => {
                        const attempts = attemptsByKey.get(t.key) ?? [];
                        const bestP = attempts.length > 0 ? Math.max(...attempts.map((r) => pct(r.score, r.total))) : null;
                        return (
                          <div
                            key={t.key}
                            className="flex items-center justify-between px-5 py-2.5 border-t border-gray-800"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-1.5 h-1.5 rounded-full ${
                                  bestP === null ? "bg-gray-700" : bestP >= 80 ? "bg-green-500" : "bg-orange-500"
                                }`}
                              />
                              <span className="text-sm text-gray-300">{t.title}</span>
                            </div>
                            <div className="flex items-center gap-4">
                              {bestP !== null ? (
                                <>
                                  <span className="text-xs text-gray-600">{attempts.length}x</span>
                                  <span className={`text-xs font-semibold ${scoreColor(bestP)}`}>{bestP}%</span>
                                </>
                              ) : (
                                <span className="text-xs text-gray-700">—</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </details>
                  );
                })}
              </div>
            </details>
          );
        })}

        {unmapped && (
          <details open className="group/course rounded-2xl border border-gray-800 bg-gray-900/40 overflow-hidden">
            <summary className="flex items-center justify-between gap-3 px-5 py-3 cursor-pointer list-none hover:bg-gray-800/40 transition-colors">
              <span className="flex items-center gap-3">
                <Chevron level="course" />
                <span className="text-sm font-semibold text-gray-400">Other (topics no longer in a course)</span>
              </span>
            </summary>
            <div className="px-3 pb-3">
              {unmapped.groups.flatMap((g) =>
                g.topics.map(({ topic, rows }) => {
                  const bestP = Math.max(...rows.map((r) => pct(r.score, r.total)));
                  return (
                    <div key={topic.key} className="flex items-center justify-between px-5 py-2.5 border-t border-gray-800">
                      <span className="text-sm text-gray-300 capitalize">{topic.title}</span>
                      <span className="flex items-center gap-4">
                        <span className="text-xs text-gray-600">{rows.length}x</span>
                        <span className={`text-xs font-semibold ${scoreColor(bestP)}`}>{bestP}%</span>
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </details>
        )}
      </div>
    </section>
  );
}
