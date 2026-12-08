import { createClient } from "@/lib/supabase/server";
import { visiblePathIds } from "@/lib/paths/access";
import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getTopicBySlug, type Subject } from "@/lib/topics/data";
import { getSubjectMeta, SUBJECTS } from "@/lib/subjects";
import { learningPaths, type PathId } from "@/lib/paths/data";
import { courses, type Course } from "@/lib/admin/course-groups";
import { resultPathId } from "@/lib/pools/path-topics";
import { hasRealLesson } from "@/lib/lessons/paths";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { getMasterSpec, masterSpecsForPath } from "@/lib/pools/master";
import { masterAttempts as masterAttemptsLeft, poolUsage } from "@/lib/pools/remaining";

// Student dashboard: continue the learning path you're working on, see your paths' progress and
// your recent results. Topic lists come from the learning paths (lib/admin/course-groups), so shared
// topics count on every path that includes them.

interface TopicResult {
  id: string;
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  /** Learning path the test was taken from (null on older results) */
  path_id?: string | null;
}

interface MasterResult {
  id: string;
  subject: string;
  test_key: string | null;
  score: number;
  total: number;
  created_at: string;
}

const pct = (score: number, total: number) => Math.round((score / total) * 100);

/** Original JS/React topics always have lessons; path topics only once their lesson is written. */
function hasContent(subject: string, slug: string) {
  return subject === "javascript" || subject === "react" || hasRealLesson(subject, slug);
}

function masterLabel(r: MasterResult) {
  if (r.test_key) {
    const [pathId, domainSlug] = r.test_key.split(":");
    const spec = getMasterSpec(pathId, domainSlug);
    if (spec) return { title: `${spec.domain.name} Master Test`, sub: spec.path.label, text: SUBJECTS[spec.path.id].text };
  }
  if (r.subject === "combined") return { title: "Full GQ Master Test", sub: "Master Test", text: "text-primary" };
  return { title: `${getSubjectMeta(r.subject)?.label ?? r.subject} Master Test`, sub: "Master Test", text: "text-primary" };
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const user = await getAuthUser();
  if (!user) redirect("/login");

  // The pool summary and visible paths are started now so later lookups don't wait on them.
  const [{ data: topicResults }, { data: masterResults }, , visible] = await Promise.all([
    fetchAll<TopicResult>((from, to) =>
      supabase
        .from("topic_test_results")
        // Only what the dashboard shows — not the stored question responses.
        .select("id, subject, topic_slug, score, total, created_at, path_id")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .range(from, to)
    ),
    fetchAll<MasterResult>((from, to) =>
      supabase
        .from("master_test_results")
        .select("id, subject, test_key, score, total, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .range(from, to)
    ),
    poolUsage(user.id),
    visiblePathIds(user.id),
  ]);

  // Attempted topics and master test attempts.
  const attempted = new Set(topicResults.map((r) => `${r.subject}/${r.topic_slug}`));
  const masterAttempts = new Map<string, number>();
  for (const r of masterResults) if (r.test_key) masterAttempts.set(r.test_key, (masterAttempts.get(r.test_key) ?? 0) + 1);

  const pathStats = (c: Course) => {
    const topics = c.groups.flatMap((g) => g.topics);
    const masters = masterSpecsForPath(c.id);
    return {
      topics,
      done: topics.filter((t) => attempted.has(t.key)).length,
      mastersTaken: masters.reduce((n, m) => n + (masterAttempts.get(m.key) ?? 0), 0),
      masters,
    };
  };
  // A path shows only once the student has worked on it: a topic test taken from that path (older
  // results count towards the topic's home path) or one of its master tests. Shared topics still
  // count as done in every path that lists them.
  const activePaths = new Set<string>([
    ...topicResults.map((r) => resultPathId(r)),
    ...masterResults.flatMap((r) => (r.test_key ? [r.test_key.split(":")[0]] : [])),
  ]);
  const startedCourses = courses.filter((c) => activePaths.has(c.id) && visible.has(c.id as PathId));

  // The path to continue: the one the most recent result was taken from.
  const latestTopic = topicResults[0];
  const latestMaster = masterResults[0];
  let current: Course | undefined;
  if (latestMaster?.test_key && (!latestTopic || latestMaster.created_at > latestTopic.created_at)) {
    current = startedCourses.find((c) => c.id === latestMaster.test_key!.split(":")[0]);
  }
  if (!current && latestTopic) current = startedCourses.find((c) => c.id === resultPathId(latestTopic));

  // Continue card details: next topic to try and next master test.
  let nextTopic: { subject: string; slug: string; title: string } | undefined;
  let nextMaster: { href: string; name: string; left: number; total: number } | undefined;
  let currentStats: ReturnType<typeof pathStats> | undefined;
  if (current) {
    currentStats = pathStats(current);
    nextTopic = currentStats.topics.find((t) => !attempted.has(t.key) && hasContent(t.subject, t.slug));
    // Tests left come from pool usage; specs without a stocked pool aren't returned.
    const left = await masterAttemptsLeft(user.id, currentStats.masters);
    const m = currentStats.masters.find((s) => (left.get(s.key)?.left ?? 0) > 0);
    if (m) {
      const a = left.get(m.key)!;
      nextMaster = { href: `/learning-paths/${current.id}/master/${m.domainSlug}`, name: `${m.domain.name} Master Test`, left: a.left, total: a.total };
    }
  }

  // Recent results: newest first across topic and master tests.
  const recent = [
    ...masterResults.slice(0, 5).map((r) => ({ kind: "master" as const, r, at: r.created_at })),
    ...topicResults.slice(0, 8).map((r) => ({ kind: "topic" as const, r, at: r.created_at })),
  ]
    .sort((a, b) => (a.at < b.at ? 1 : -1))
    .slice(0, 8);

  const firstName = user.user_metadata?.full_name?.split(" ")[0] || user.email?.split("@")[0] || "there";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-ink">Welcome back, {firstName}</h1>
        <p className="text-ink-muted mt-1 text-sm">Pick up where you left off.</p>
      </div>

      {/* Continue · Browse · Master test */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {current && currentStats ? (
          <Link
            href={`/learning-paths?path=${current.id}`}
            className="md:col-span-1 bg-tint-active border border-primary/30 hover:border-primary/50 rounded-card p-6 transition-all"
          >
            <p className="text-xs text-ink-muted mb-1">Continue learning</p>
            <h3 className={`font-semibold text-sm mb-3 ${current.text}`}>{current.label}</h3>
            <div className="h-1.5 rounded-full bg-subtle overflow-hidden mb-2">
              <div
                className="h-full bg-primary"
                style={{ width: `${Math.round((currentStats.done / Math.max(1, currentStats.topics.length)) * 100)}%` }}
              />
            </div>
            <p className="text-xs text-ink-muted">
              {currentStats.done} / {currentStats.topics.length} topics attempted
            </p>
            {nextTopic && (
              <p className="text-xs text-ink mt-3">
                Next up: <span className="text-ink">{nextTopic.title}</span>
              </p>
            )}
          </Link>
        ) : (
          <Link
            href="/learning-paths"
            className="bg-tint-active border border-primary/30 hover:border-primary/50 rounded-card p-6 transition-all"
          >
            <p className="text-xs text-ink-muted mb-1">Get started</p>
            <h3 className="text-ink font-semibold text-sm mb-1">Choose a learning path</h3>
            <p className="text-ink-muted text-xs">Pick the GQ role you&apos;re preparing for and start with its first topic.</p>
          </Link>
        )}

        <Link
          href="/learning-paths"
          className="bg-panel border border-line hover:border-primary/40 rounded-card p-6 transition-all"
        >
          <div className="text-2xl mb-3">📚</div>
          <h3 className="text-ink font-semibold mb-1 text-sm">Browse learning paths</h3>
          <p className="text-ink-muted text-xs">Lessons, topic tests and master tests for every GQ role</p>
        </Link>

        {nextMaster ? (
          <Link
            href={nextMaster.href}
            className="bg-tint-active border border-primary/30 hover:border-primary/50 rounded-card p-6 transition-all"
          >
            <div className="text-2xl mb-3">⚡</div>
            <h3 className="text-ink font-semibold mb-1 text-sm">{nextMaster.name}</h3>
            <p className="text-ink-muted text-xs">
              {current?.label} · {nextMaster.left} of {nextMaster.total} tests left
            </p>
          </Link>
        ) : (
          <div className="bg-panel border border-line rounded-card p-6">
            <div className="text-2xl mb-3">⚡</div>
            <h3 className="text-ink font-semibold mb-1 text-sm">Master tests</h3>
            <p className="text-ink-muted text-xs">
              {current
                ? "You've taken every available master test for this path, or none are ready yet."
                : "Each area of a learning path ends with a master test once you've studied its topics."}
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Your learning paths */}
        <div className="bg-panel border border-line rounded-card p-6">
          <h2 className="text-ink font-semibold mb-5 text-sm">Your learning paths</h2>
          {startedCourses.length > 0 ? (
            <div className="space-y-3">
              {startedCourses.map((c) => {
                const s = pathStats(c);
                const p = Math.round((s.done / Math.max(1, s.topics.length)) * 100);
                return (
                  <Link
                    key={c.id}
                    href={`/learning-paths?path=${c.id}`}
                    className="block rounded-card border border-line hover:border-primary/40 px-4 py-3 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className={`text-sm font-semibold ${c.text}`}>{c.label}</span>
                      <span className="text-xs text-ink-muted">
                        {s.done} / {s.topics.length} topics
                      </span>
                    </div>
                    <div className="h-1 rounded-full bg-subtle overflow-hidden">
                      <div className="h-full bg-tint-active" style={{ width: `${p}%` }} />
                    </div>
                    <p className="text-[11px] text-ink-muted mt-2">
                      {s.mastersTaken} master test{s.mastersTaken === 1 ? "" : "s"} taken
                    </p>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="space-y-1">
              <p className="text-xs text-ink-muted mb-3">You haven&apos;t started a path yet. Pick one to begin:</p>
              {learningPaths.filter((p) => visible.has(p.id)).map((p) => (
                <Link
                  key={p.id}
                  href={`/learning-paths?path=${p.id}`}
                  className={`block text-sm py-1.5 hover:underline ${SUBJECTS[p.id].text}`}
                >
                  {p.label} →
                </Link>
              ))}
            </div>
          )}
          <Link href="/learning-paths" className="inline-block mt-5 text-xs text-primary hover:text-primary transition-colors">
            View all learning paths →
          </Link>
        </div>

        {/* Recent results */}
        <div className="bg-panel border border-line rounded-card p-6">
          <h2 className="text-ink font-semibold mb-5 text-sm">Recent Test Results</h2>
          {recent.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-ink-muted text-sm mb-4">No tests taken yet.</p>
              <Link href="/learning-paths" className="text-primary text-sm transition-colors">
                Start with a topic →
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {recent.map((item) => {
                const r = item.r;
                const label =
                  item.kind === "master"
                    ? masterLabel(item.r)
                    : {
                        title: getTopicBySlug(item.r.subject as Subject, item.r.topic_slug)?.title ?? item.r.topic_slug.replace(/-/g, " "),
                        sub: getSubjectMeta(item.r.subject)?.label ?? item.r.subject,
                        text: getSubjectMeta(item.r.subject)?.text ?? "text-ink-muted",
                      };
                const p = pct(r.score, r.total);
                return (
                  <div key={`${item.kind}-${r.id}`} className="flex items-center justify-between py-2.5 border-b border-line last:border-0">
                    <div>
                      <p className="text-sm text-ink">{label.title}</p>
                      <p className={`text-xs ${label.text}`}>
                        {item.kind === "master" && label.sub !== "Master Test" ? `Master Test · ${label.sub}` : label.sub}
                      </p>
                    </div>
                    <span className={`text-sm font-bold ${p >= 70 ? "text-success" : "text-danger"}`}>{p}%</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
