import Link from "next/link";
import { customPathTopicSections, specsFor, topicTarget, type CustomMasterPath } from "@/lib/custom-master-paths";
import { masterAttempts } from "@/lib/pools/remaining";
import { SUBJECTS } from "@/lib/subjects";
import Collapsible from "@/components/collapsible";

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
      <div className="space-y-3">
        {paths.map((path) => {
          const sections = customPathTopicSections(path);
          const topicKeys = [...new Set(sections.flatMap((s) => s.spec.topics.map((t) => `${t.subject}/${t.slug}`)))];
          const attempted = topicKeys.filter((k) => bestTopic.has(k)).length;
          const perfect = topicKeys.filter((k) => bestTopic.get(k) === 100).length;
          const testsWithResults = sections.filter((s) => byTest.has(s.spec.key)).length;
          return (
            <div key={path.id} className="bg-panel border border-line rounded-card">
              <Collapsible
                headerClassName="px-5 py-4 hover:bg-subtle"
                title={
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-ink truncate">{path.name}</span>
                    {path.description && <span className="block text-xs text-ink-muted truncate">{path.description}</span>}
                  </span>
                }
                meta={
                  <span className="text-xs text-ink-muted whitespace-nowrap">
                    {testsWithResults}/{sections.length} tests started · {attempted}/{topicKeys.length} topics · {perfect} at 100%
                  </span>
                }
              >
                {sections.length === 0 ? (
                  <p className="px-5 pb-4 text-sm text-ink-muted">No master tests added yet.</p>
                ) : (
                  <div className="border-t border-line divide-y divide-line">
                    {sections.map(({ spec, areas }) => {
                      const results = byTest.get(spec.key) ?? [];
                      const best = results.length ? Math.max(...results.map((r) => pct(r.score, r.total))) : null;
                      const a = attempts.get(spec.key);
                      const topics = areas.flatMap((ar) => ar.topics);
                      return (
                        <Collapsible
                          key={spec.key}
                          headerClassName="pl-8 pr-5 py-3 hover:bg-subtle"
                          title={
                            <span className="text-sm text-ink truncate">
                              <span className="font-semibold">{spec.domain.name}</span>
                              <span className={`ml-2 text-xs ${SUBJECTS[spec.path.id]?.text ?? "text-ink-muted"}`}>{spec.path.label}</span>
                            </span>
                          }
                          meta={
                            <span className="flex items-center gap-3 text-xs text-ink-muted whitespace-nowrap">
                              <span>{results.length} taken</span>
                              {a && <span>{a.left}/{a.total} left</span>}
                              <span className={`w-10 text-right font-semibold ${best !== null ? scoreColor(best) : "text-ink-soft"}`}>
                                {best !== null ? `${best}%` : "—"}
                              </span>
                            </span>
                          }
                        >
                          <div className="pl-16 pr-5 pb-4">
                            {results[0] && <p className="text-xs text-ink-soft mb-2">Last attempt {shortDate(results[0].created_at)}</p>}
                            <div className="grid sm:grid-cols-2 gap-x-8">
                              {topics.map((t) => {
                                const { subject, slug } = topicTarget(spec.path.id, t);
                                const b = bestTopic.get(`${subject}/${slug}`);
                                return (
                                  <Link
                                    key={`${subject}/${slug}`}
                                    href={`/admin/users/${userId}?tab=pool&cp=${path.id}&path=${spec.path.id}&subject=${subject}&topic=${slug}`}
                                    className="flex items-center justify-between gap-3 py-1.5 border-b border-line/60 text-xs text-ink-muted hover:text-ink transition-colors"
                                  >
                                    <span className="truncate">{t.title}</span>
                                    <span className={`shrink-0 font-semibold ${b !== undefined ? scoreColor(b) : "text-ink-soft font-normal"}`}>
                                      {b !== undefined ? `${b}%` : "—"}
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </Collapsible>
                      );
                    })}
                  </div>
                )}
              </Collapsible>
            </div>
          );
        })}
      </div>
    </section>
  );
}
