import Link from "next/link";
import { customPathTopicSections, specsFor, topicTarget, type CustomMasterPath } from "@/lib/custom-master-paths";
import { masterAttempts } from "@/lib/pools/remaining";
import { SUBJECTS } from "@/lib/subjects";

// Admin → Users → student → Overview: progress on each custom master path assigned to this student.
// The tests inside are the regular master tests, so the numbers come from the same results as the
// learning path sections below; this just groups them the way the admin built the custom path.

interface MasterResult {
  test_key: string | null;
  score: number;
  total: number;
  created_at: string;
}

interface TopicResult {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
}

const pct = (score: number, total: number) => Math.round((score / total) * 100);
const scoreColor = (p: number) => (p === 100 ? "text-success" : p >= 80 ? "text-warning" : "text-danger");
const shortDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default async function CustomPathProgress({
  userId,
  paths,
  masterResults,
  topicResults,
}: {
  userId: string;
  paths: CustomMasterPath[];
  masterResults: MasterResult[];
  topicResults: TopicResult[];
}) {
  if (paths.length === 0) return null;
  const attempts = await masterAttempts(userId, paths.flatMap(specsFor));

  // Best topic test score per "subject/slug", and master results per test key (newest first).
  const bestTopic = new Map<string, number>();
  for (const r of topicResults) {
    const key = `${r.subject}/${r.topic_slug}`;
    bestTopic.set(key, Math.max(bestTopic.get(key) ?? -1, pct(r.score, r.total)));
  }
  const byTest = new Map<string, MasterResult[]>();
  for (const r of masterResults) {
    if (!r.test_key) continue;
    byTest.set(r.test_key, [...(byTest.get(r.test_key) ?? []), r]);
  }

  return (
    <section>
      <h2 className="text-sm font-semibold text-ink uppercase tracking-wider mb-1">Custom master paths</h2>
      <p className="text-xs text-ink-soft mb-4">
        Paths assigned to this student. Each test is the regular master test, so these results also appear under its learning path.
      </p>
      <div className="space-y-4">
        {paths.map((path) => {
          const sections = customPathTopicSections(path);
          const topicKeys = [...new Set(sections.flatMap((s) => s.spec.topics.map((t) => `${t.subject}/${t.slug}`)))];
          const attempted = topicKeys.filter((k) => bestTopic.has(k)).length;
          const perfect = topicKeys.filter((k) => bestTopic.get(k) === 100).length;
          const testsWithResults = sections.filter((s) => byTest.has(s.spec.key)).length;
          return (
            <div key={path.id} className="bg-panel border border-line rounded-card">
              <div className="px-5 py-4 border-b border-line flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-ink">{path.name}</p>
                  {path.description && <p className="text-xs text-ink-muted mt-0.5">{path.description}</p>}
                </div>
                <p className="text-xs text-ink-muted">
                  {testsWithResults} of {sections.length} master tests started · {attempted} of {topicKeys.length} topics attempted · {perfect} at 100%
                </p>
              </div>
              {sections.length === 0 ? (
                <p className="px-5 py-4 text-sm text-ink-muted">No master tests added yet.</p>
              ) : (
                <div className="divide-y divide-line">
                  {sections.map(({ spec, areas }) => {
                    const results = byTest.get(spec.key) ?? [];
                    const best = results.length ? Math.max(...results.map((r) => pct(r.score, r.total))) : null;
                    const a = attempts.get(spec.key);
                    return (
                      <div key={spec.key} className="px-5 py-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                          <p className="text-sm font-semibold text-ink">
                            {spec.domain.name} Master Test{" "}
                            <span className={`text-xs font-medium ${SUBJECTS[spec.path.id]?.text ?? "text-ink-muted"}`}>· {spec.path.label}</span>
                          </p>
                          <p className="text-xs text-ink-muted">
                            {results.length} taken
                            {a && ` · ${a.left} of ${a.total} left`}
                            {best !== null && (
                              <>
                                {" · best "}
                                <span className={`font-semibold ${scoreColor(best)}`}>{best}%</span>
                              </>
                            )}
                            {results[0] && ` · last ${shortDate(results[0].created_at)}`}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {areas.flatMap((ar) => ar.topics).map((t) => {
                            const { subject, slug } = topicTarget(spec.path.id, t);
                            const b = bestTopic.get(`${subject}/${slug}`);
                            return (
                              <Link
                                key={`${subject}/${slug}`}
                                href={`/admin/users/${userId}?tab=pool&cp=${path.id}&path=${spec.path.id}&subject=${subject}&topic=${slug}`}
                                className="text-xs px-2.5 py-1 rounded-control border border-line text-ink-muted hover:text-ink hover:border-primary/40 transition-colors"
                              >
                                {t.title}
                                {b !== undefined ? (
                                  <span className={`ml-1.5 font-semibold ${scoreColor(b)}`}>{b}%</span>
                                ) : (
                                  <span className="ml-1.5 text-ink-soft">—</span>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
