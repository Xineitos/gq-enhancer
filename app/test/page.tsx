import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { visiblePathIds } from "@/lib/paths/access";
import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { learningPaths } from "@/lib/paths/data";
import { SUBJECTS } from "@/lib/subjects";
import { masterSpecsForPath, MASTER_ATTEMPTS, MASTER_TEST_SIZE } from "@/lib/pools/master";
import { masterAttempts } from "@/lib/pools/remaining";
import MasterTestSearch from "@/components/master-test-search";
import { GQ_MEANING } from "@/components/gq-term";
import { TopicIcon, pathIcon } from "@/components/topic-icon";

export const metadata: Metadata = { title: "Master tests" };


// Tests tab: every learning path's master tests, one per skill area (e.g. UI Engineer → JavaScript,
// React, HTML & CSS). Each test is 40 questions drawn from that area's master pool; students get
// 3 different attempts.

export default async function TestsPage() {
  const supabase = await createClient();
  const user = await getAuthUser();
  if (!user) redirect("/login");

  // Only master tests from paths an admin has made available to this student.
  const visible = await visiblePathIds(user.id);
  const visiblePaths = learningPaths.filter((p) => visible.has(p.id));
  const allSpecs = visiblePaths.flatMap((p) => masterSpecsForPath(p.id));
  const [{ data: results }, left] = await Promise.all([
    supabase.from("master_test_results").select("test_key, score, total").eq("user_id", user.id).not("test_key", "is", null),
    masterAttempts(user.id, allSpecs),
  ]);

  // This student's attempts per test.
  const attempts = new Map<string, { n: number; best: number }>();
  for (const r of (results ?? []) as { test_key: string; score: number; total: number }[]) {
    const p = Math.round((r.score / r.total) * 100);
    const a = attempts.get(r.test_key) ?? { n: 0, best: 0 };
    attempts.set(r.test_key, { n: a.n + 1, best: Math.max(a.best, p) });
  }

  const paths = visiblePaths
    .map((path) => ({
      path,
      tests: masterSpecsForPath(path.id).map((spec) => ({
        spec,
        // Startable: every topic has at least its quota of master questions (masterStocked — the rule
        // startMasterTest uses; masterAttempts only lists those tests).
        ready: left.has(spec.key),
        taken: attempts.get(spec.key),
        left: left.get(spec.key),
      })),
    }))
    // Paths with master tests first (UI Engineer leading), then the rest.
    .sort((a, b) => {
      const score = (x: typeof a) => (x.path.id === "ui-engineer" ? 2 : x.tests.some((t) => t.ready) ? 1 : 0);
      return score(b) - score(a);
    });

  const scoreTone = (v: number) => (v === 100 ? "text-perfect" : v >= 80 ? "text-success" : v >= 60 ? "text-warning" : "text-danger");

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0">
      <div className="mb-10 flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-3xl min-w-0">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Master Tests</h1>
        <p className="text-ink-muted mt-2 text-sm leading-relaxed">
          Each area of a learning path has its own master test: {MASTER_TEST_SIZE} questions mixing every topic in the area, like the real{" "}
          <abbr title={GQ_MEANING} className="no-underline cursor-help border-b border-dotted border-current">
            GQ
          </abbr>{" "}
          (the skills assessment for your role).
          You get {MASTER_ATTEMPTS} different tests per area (never repeating a question), and your results show a score for each topic.
        </p>
      </div>
        <MasterTestSearch rootId="master-test-list" />
      </div>

      <div id="master-test-list" className="space-y-12">
        {paths.map(({ path, tests }) => {
          const meta = SUBJECTS[path.id];
          return (
            <section key={path.id} data-search-group>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`w-10 h-10 shrink-0 rounded-control border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
                    <TopicIcon icon={pathIcon(path.id, path.label)} />
                  </span>
                  <h2 className="min-w-0 text-xl font-semibold text-ink break-words">{path.label}</h2>
                </div>
                <Link href={`/learning-paths?path=${path.id}`} className="text-[12px] px-3.5 py-1.5 rounded-full bg-tint text-ink-muted hover:text-ink transition-colors">
                  View path →
                </Link>
              </div>

              {tests.length === 0 ? (
                <p className="rounded-card border border-line bg-panel px-5 py-4 text-sm text-ink-muted">
                  Master tests will appear here once this path&apos;s lessons are written.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
                  {tests.map(({ spec, ready, taken, left: remaining }) => {
                    const total = remaining?.total ?? MASTER_ATTEMPTS;
                    const testsLeft = remaining?.left ?? MASTER_ATTEMPTS;
                    const body = (
                      <>
                        <div className="relative flex items-start justify-between gap-3">
                          <span className={`w-11 h-11 shrink-0 rounded-control border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
                            <TopicIcon name={spec.domain.name} />
                          </span>
                          <div className="flex flex-wrap justify-end gap-1.5">
                            <span className="text-[11px] text-ink-muted border border-line bg-panel rounded-full px-2 py-0.5">{MASTER_TEST_SIZE} questions</span>
                            <span className="text-[11px] text-ink-muted border border-line bg-panel rounded-full px-2 py-0.5">{spec.topics.length} topics</span>
                            {taken && (
                              <span className={`text-[11px] font-semibold border border-line bg-panel rounded-full px-2 py-0.5 ${scoreTone(taken.best)}`} title={`Taken ${taken.n} time${taken.n === 1 ? "" : "s"}, best score ${taken.best}%`}>Best {taken.best}% · {taken.n} taken</span>
                            )}
                          </div>
                        </div>
                        <h3 className="relative mt-5 text-[17px] font-semibold text-ink break-words">{spec.domain.name} Master Test</h3>
                        <p className="relative mt-1.5 text-[13px] leading-relaxed text-ink-muted line-clamp-2">{spec.topics.map((t) => t.title).join(" · ")}</p>
                        <div className="relative mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
                          {ready ? (
                            <span className="flex items-center gap-2 text-[12px] text-ink-muted" title="Tests you can still take that are made entirely of questions you haven't seen yet">
                              <span className="flex gap-1" aria-hidden>
                                {Array.from({ length: total }, (_, i) => (
                                  <span key={i} className={`w-2 h-2 rounded-full ${i < total - testsLeft ? "bg-ink/20" : "bg-primary"}`} />
                                ))}
                              </span>
                              {testsLeft} new {testsLeft === 1 ? "test" : "tests"} left
                            </span>
                          ) : (
                            <span className="text-[12px] text-ink-soft">Not available yet</span>
                          )}
                          {ready && (
                            <span className="inline-flex items-center h-9 px-4 rounded-full bg-primary text-on-solid text-[13px] font-semibold group-hover:bg-primary-hover transition-colors">
                              {testsLeft === 0 ? "View results" : taken ? "Retake" : "Start"}
                            </span>
                          )}
                        </div>
                      </>
                    );
                    const cls = "group relative flex flex-col min-h-[230px] rounded-card border border-line bg-panel p-5 overflow-hidden transition-all";
                    return ready ? (
                      <Link
                        key={spec.key}
                        data-search={`${spec.domain.name} master ${path.label} ${spec.topics.map((t) => t.title).join(" ")}`.toLowerCase()}
                        href={`/learning-paths/${path.id}/master/${spec.domainSlug}`}
                        className={`${cls} hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-sm`}
                      >
                        {body}
                      </Link>
                    ) : (
                      <div key={spec.key} data-search={`${spec.domain.name} master ${path.label} ${spec.topics.map((t) => t.title).join(" ")}`.toLowerCase()} className={`${cls} opacity-70`}>
                        {body}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
