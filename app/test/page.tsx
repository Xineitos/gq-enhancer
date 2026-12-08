import { createClient } from "@/lib/supabase/server";
import { visiblePathIds } from "@/lib/paths/access";
import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { learningPaths } from "@/lib/paths/data";
import { SUBJECTS } from "@/lib/subjects";
import { masterSpecsForPath, MASTER_ATTEMPTS, MASTER_TEST_SIZE } from "@/lib/pools/master";
import { masterAttempts, poolUsage } from "@/lib/pools/remaining";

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
  const [usage, { data: results }, left] = await Promise.all([
    poolUsage(user.id),
    supabase.from("master_test_results").select("test_key, score, total").eq("user_id", user.id).not("test_key", "is", null),
    masterAttempts(user.id, allSpecs),
  ]);

  // Active master questions per "path|subject/topic", and this student's attempts per test.
  const masterCounts = new Map<string, number>();
  for (const r of usage) {
    if (r.kind !== "master") continue;
    const key = `${r.path_id}|${r.subject}/${r.topic_slug}`;
    masterCounts.set(key, (masterCounts.get(key) ?? 0) + r.active);
  }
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
        ready: spec.topics.every((t) => (masterCounts.get(`${path.id}|${t.subject}/${t.slug}`) ?? 0) >= t.quota * 3),
        taken: attempts.get(spec.key),
        left: left.get(spec.key),
      })),
    }))
    // Paths with master tests first (UI Engineer leading), then the rest.
    .sort((a, b) => {
      const score = (x: typeof a) => (x.path.id === "ui-engineer" ? 2 : x.tests.some((t) => t.ready) ? 1 : 0);
      return score(b) - score(a);
    });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-ink">Master Tests</h1>
        <p className="text-ink-muted mt-2 text-sm">
          Each area of a learning path has its own master test: {MASTER_TEST_SIZE} questions mixing every topic in the
          area, like the real GQ. You get {MASTER_ATTEMPTS} different tests per area (never repeating a question), and your results show a score for
          each topic.
        </p>
      </div>

      <div className="space-y-10">
        {paths.map(({ path, tests }) => {
          const meta = SUBJECTS[path.id];
          return (
            <section key={path.id}>
              <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className={`text-lg font-semibold ${meta.text}`}>{path.label}</h2>
                <Link href={`/learning-paths?path=${path.id}`} className="text-xs text-ink-muted hover:text-ink transition-colors">
                  View path →
                </Link>
              </div>

              {tests.length === 0 ? (
                <p className="rounded-card border border-line bg-subtle px-5 py-4 text-sm text-ink-muted">
                  Master tests will appear here once this path&apos;s lessons are written.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tests.map(({ spec, ready, taken, left: remaining }) => {
                    const testsLeft = remaining?.left ?? MASTER_ATTEMPTS;
                    const card = (
                      <>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badge}`}>
                            {MASTER_TEST_SIZE} questions
                          </span>
                          <span className="text-[11px] text-ink-muted">{spec.topics.length} topics</span>
                        </div>
                        <h3 className="text-ink font-semibold">{spec.domain.name} Master Test</h3>
                        <p className="text-xs text-ink-muted mt-1 line-clamp-2">
                          {spec.topics.map((t) => t.title).join(" · ")}
                        </p>
                        <div className="mt-3 flex items-center justify-between text-xs">
                          {ready ? (
                            <span className="text-ink-muted">
                              {testsLeft} of {remaining?.total ?? MASTER_ATTEMPTS} tests left
                              {taken && <span className="text-success"> · best {taken.best}%</span>}
                            </span>
                          ) : (
                            <span className="text-ink-soft">Not available yet</span>
                          )}
                          {ready && <span className={meta.text}>{testsLeft === 0 ? "View →" : "Start →"}</span>}
                        </div>
                      </>
                    );
                    return ready ? (
                      <Link
                        key={spec.key}
                        href={`/learning-paths/${path.id}/master/${spec.domainSlug}`}
                        className="rounded-card border border-line hover:border-primary/40 bg-subtle p-5 transition-colors"
                      >
                        {card}
                      </Link>
                    ) : (
                      <div key={spec.key} className="rounded-card border border-line bg-subtle p-5 opacity-70">
                        {card}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="mt-12 pt-8 border-t border-line">
        <p className="text-ink-muted text-sm mb-3">Want to review a topic first?</p>
        <Link href="/learning-paths" className="text-primary hover:text-primary text-sm transition-colors">
          ← Back to GQ Learning Paths
        </Link>
      </div>
    </div>
  );
}
