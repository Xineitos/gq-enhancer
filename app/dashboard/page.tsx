import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { visiblePathIds } from "@/lib/paths/access";
import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getTopicBySlug, type Subject } from "@/lib/topics/data";
import { getSubjectMeta, SUBJECTS } from "@/lib/subjects";
import { learningPaths, type PathId } from "@/lib/paths/data";
import { courses, type Course, type CourseTopic } from "@/lib/admin/course-groups";
import { currentPathId, startedPathIds } from "@/lib/paths/current-path";
import { pathTopicCount, topicCountLabel } from "@/lib/paths/topic-count";
import { hasRealLesson } from "@/lib/lessons/paths";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { getMasterSpec, masterSpecsForPath, type MasterSpec } from "@/lib/pools/master";
import { stillMissedIn, topicProgress } from "@/lib/pools/progress";
import { canAccessMasterTest } from "@/lib/custom-master-paths";
import { masterAttempts as masterAttemptsLeft, poolUsage, topicAttempts } from "@/lib/pools/remaining";
import { TopicIcon, pathIcon } from "@/components/topic-icon";
import DashboardResultsTile from "@/components/dashboard-results-tile";
import { dueReviewCount } from "@/lib/lessons/progress";
import { cookies } from "next/headers";

export const metadata: Metadata = { title: "Dashboard" };


// Student dashboard: what to do next, how far the current path is, what needs another look, and
// every started path broken into its skill domains. Progress means topics at 100% — students are
// asked not to move on from a topic until they reach it.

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
  missed_topics: string[] | null;
  topic_scores: Record<string, { correct: number; total: number }> | null;
}

const pct = (score: number, total: number) => Math.round((score / total) * 100);
const scoreTone = (p: number) => (p === 100 ? "text-perfect" : p >= 80 ? "text-success" : p >= 60 ? "text-warning" : "text-danger");

/**
 * Whether a topic of this path is offered as the next topic (and needed for a domain's master test):
 * the rule getMasterSpec uses — topics linked in from another subject / path (and area extras) always
 * have a lesson and test; the path's own topics only once their lesson is written. Topics without a
 * lesson can't be studied or tested, so offering them would point students at topics they can't take yet.
 */
function hasContent(pathId: string, t: { subject: string; slug: string }) {
  return t.subject !== pathId || hasRealLesson(pathId, t.slug);
}

function masterLabel(r: MasterResult) {
  if (r.test_key) {
    const [pathId, domainSlug] = r.test_key.split(":");
    const spec = getMasterSpec(pathId, domainSlug);
    if (spec) return { title: `${spec.domain.name} Master Test`, sub: `Master Test · ${spec.path.label}`, text: SUBJECTS[spec.path.id].text };
  }
  if (r.subject === "combined") return { title: "Full GQ Master Test", sub: "Master Test", text: "text-ink-muted" };
  return { title: `${getSubjectMeta(r.subject)?.label ?? r.subject} Master Test`, sub: "Master Test", text: "text-ink-muted" };
}




const REVIEW_ICON = (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />
  </svg>
);

export default async function DashboardPage() {
  const supabase = await createClient();
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const [{ data: topicResults }, { data: masterResults }, , visible] = await Promise.all([
    fetchAll<TopicResult>((from, to) =>
      supabase
        .from("topic_test_results")
        // Only what the dashboard shows — not the stored question responses.
        .select("id, subject, topic_slug, score, total, created_at, path_id")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .order("id") // tie-breaker so pages never overlap or skip a row
        .range(from, to)
    ),
    fetchAll<MasterResult>((from, to) =>
      supabase
        .from("master_test_results")
        .select("id, subject, test_key, score, total, created_at, missed_topics, topic_scores")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .order("id") // tie-breaker so pages never overlap or skip a row
        .range(from, to)
    ),
    poolUsage(user.id),
    visiblePathIds(user.id),
  ]);

  // Missed / at 100% / best score per topic — the shared rule (lib/pools/progress.ts): a miss in the
  // latest attempt of any master test covering the topic sends it back for review until the topic
  // test reaches 100% again; the best shown is the best since that miss (else best ever).
  const progress = topicProgress(topicResults, masterResults);
  const bestOf = new Map<string, number>();
  for (const [key, p] of progress) if (p.best !== undefined) bestOf.set(key, p.best);
  const missedInMaster = (t: CourseTopic) => !!progress.get(t.key)?.missed;
  const isMastered = (t: CourseTopic) => !!progress.get(t.key)?.mastered;
  const isTried = (t: CourseTopic) => !!progress.get(t.key)?.tried;

  const masterAttemptCount = new Map<string, number>();
  for (const r of masterResults) if (r.test_key) masterAttemptCount.set(r.test_key, (masterAttemptCount.get(r.test_key) ?? 0) + 1);

  // Progress of a path's topics. The total is the path's topic count (lib/paths/topic-count.ts), the
  // same number the Learning Paths page shows for it; the course lists exactly those topics.
  const statsOf = (pathId: string, topics: CourseTopic[]) => {
    const path = learningPaths.find((p) => p.id === pathId);
    return {
      total: path ? pathTopicCount(path).topics : topics.length,
      mastered: topics.filter(isMastered).length,
      tried: topics.filter(isTried).length,
    };
  };

  // A path shows once the student has worked on it, and the path to continue is the one the most
  // recent result was taken from — the shared rule in lib/paths/current-path.ts (the Learning Paths
  // page opens on the same path and lists the same paths under "Your paths").
  const activePaths = startedPathIds(topicResults, masterResults);
  const startedCourses = courses.filter((c) => activePaths.has(c.id) && visible.has(c.id as PathId));
  const currentId = currentPathId(topicResults, masterResults, (id) => startedCourses.some((c) => c.id === id));
  const current: Course | undefined = startedCourses.find((c) => c.id === currentId);

  // Next topic: one missed in a master test first, then one tried but under 100%, then the next new one.
  const currentTopics = current ? current.groups.flatMap((g) => g.topics.map((t) => ({ ...t, domain: g.name }))) : [];
  const withContent = current ? currentTopics.filter((t) => hasContent(current!.id, t)) : [];
  // Next topic: the first one in study order that isn't at 100% yet (topics missed in a master test
  // count as not at 100%), so students work through a path in order.
  const nextTopic = withContent.find((t) => !isMastered(t));
  const everTried = (key: string) => topicResults.some((r) => `${r.subject}/${r.topic_slug}` === key);
  const nextReason = !nextTopic
    ? null
    : missedInMaster(nextTopic)
      ? { text: "Missed in a master test", tone: "text-danger" }
      : bestOf.has(nextTopic.key)
        ? { text: `Best ${bestOf.get(nextTopic.key)}% · aim for 100%`, tone: "text-warning" }
        : everTried(nextTopic.key)
          ? { text: "Tried before · aim for 100%", tone: "text-warning" }
          : { text: "New topic", tone: "text-ink-muted" };

  // Master tests for the current path: tests left, and which domains have every topic at 100%.
  const currentSpecs = current ? masterSpecsForPath(current.id) : [];
  const left = current ? await masterAttemptsLeft(user.id, currentSpecs) : new Map();
  const readyMaster = current
    ? currentSpecs.find((s) => {
        // Every topic of the domain that has a lesson / test is at 100% (lesson-less ones can't be).
        const g = current!.groups.find((x) => x.name === s.domain.name);
        const topics = g ? g.topics.filter((t) => hasContent(current!.id, t)) : [];
        return topics.length > 0 && topics.every(isMastered) && (left.get(s.key)?.left ?? 0) > 0;
      })
    : undefined;
  const nextMaster = readyMaster ?? currentSpecs.find((s) => (left.get(s.key)?.left ?? 0) > 0);


  // Recent results: newest first across topic and master tests.
  const recent = [
    ...masterResults.slice(0, 5).map((r) => ({ kind: "master" as const, r, at: r.created_at })),
    ...topicResults.slice(0, 6).map((r) => ({ kind: "topic" as const, r, at: r.created_at })),
  ]
    .sort((a, b) => (a.at < b.at ? 1 : -1))
    .slice(0, 6);

  // Stats strip (moved over from the profile page).
  const allPcts = [...topicResults, ...masterResults].map((r) => pct(r.score, r.total));
  const avgScore = allPcts.length ? Math.round(allPcts.reduce((a, b) => a + b, 0) / allPcts.length) : null;
  const bestScore = allPcts.length ? Math.max(...allPcts) : null;
  const topicsTried = new Set(topicResults.map((r) => `${r.subject}/${r.topic_slug}`)).size;

  // Master tests taken, per learning path (moved over from the profile page): best score, recent
  // attempts, topics missed last time, and whether the student can still retake it.
  const takenMasters = new Map<string, { spec: MasterSpec; attempts: MasterResult[] }>();
  for (const r of masterResults) {
    const [pathId, domainSlug] = (r.test_key ?? "").split(":");
    const spec = pathId && domainSlug ? getMasterSpec(pathId, domainSlug) : null;
    if (!spec || !visible.has(spec.path.id as PathId)) continue;
    const e = takenMasters.get(spec.key) ?? { spec, attempts: [] };
    e.attempts.push(r);
    takenMasters.set(spec.key, e);
  }
  const takenSpecs = [...takenMasters.values()].map((m) => m.spec);
  const [takenLeft, takenAccess] = await Promise.all([
    masterAttemptsLeft(user.id, takenSpecs),
    Promise.all(takenSpecs.map((s) => canAccessMasterTest(user.id, s.path.id, s.domainSlug))),
  ]);
  const canRetake = new Set(takenSpecs.filter((_, i) => takenAccess[i]).map((s) => s.key));
  // Topics this test's latest attempt missed that are still missed (not at 100% on the topic test since).
  const missedLastTime = (spec: MasterSpec) => stillMissedIn(progress, spec.key, spec.topics);

  // Dashboard design. Only "tiles" is offered for now (the "Switch dashboard" button was removed);
  // set CLASSIC_LAYOUT to true to bring back the "classic" design for anyone with the dash-layout cookie.
  const CLASSIC_LAYOUT = false;
  const layout: "tiles" | "classic" = CLASSIC_LAYOUT && (await cookies()).get("dash-layout")?.value === "classic" ? "classic" : "tiles";

  const firstName = user.user_metadata?.full_name?.split(" ")[0] || user.email?.split("@")[0] || "there";
  const glass = "rounded-[26px] border border-line bg-panel/80 backdrop-blur";
  // Daily review: Quick check questions due today (null before migration 023).
  const reviewDue = await dueReviewCount();

  // Score history for the chart: the last 12 tests, oldest first.
  const history = [...topicResults, ...masterResults]
    .sort((a, b) => (a.created_at < b.created_at ? -1 : 1))
    .slice(-12)
    .map((r) => ({ p: pct(r.score, r.total), at: r.created_at }));

  // Per started path: progress, average and a sparkline of its recent topic scores.
  const pathRows = startedCourses.map((c) => {
    const topics = c.groups.flatMap((g) => g.topics);
    // Topic tests have to reach 100%, so a topic average says little. This row uses the path's master
    // test scores instead: their average and the trend of the latest attempts (newest results come first).
    const topicKeys = new Set(topics.map((t) => t.key));
    const ms = masterResults.filter((r) => (r.test_key ?? "").startsWith(`${c.id}:`));
    const mScores = ms.map((r) => pct(r.score, r.total));
    return {
      c,
      s: statsOf(c.id, topics),
      avg: mScores.length ? Math.round(mScores.reduce((a, b) => a + b, 0) / mScores.length) : null,
      masters: ms.length,
      // Trend of the last 8 tests in this path — topic tests on its topics and its master tests.
      spark: [
        ...topicResults.filter((r) => topicKeys.has(`${r.subject}/${r.topic_slug}`)),
        ...ms,
      ]
        .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
        .slice(0, 8)
        .reverse()
        .map((r) => pct(r.score, r.total)),
    };
  });

  const currentMeta = current ? SUBJECTS[current.id as PathId] : undefined;
  const pathStats = current ? statsOf(current.id, currentTopics) : { total: 0, mastered: 0, tried: 0 };
  const currentPath = current ? learningPaths.find((p) => p.id === current.id) : undefined;
  const currentCount = currentPath ? pathTopicCount(currentPath) : undefined;
  const pathPct = Math.round((pathStats.mastered / Math.max(1, pathStats.total)) * 100);
  // Next test: the next topic test to take (missed in a master first, then under 100%, then new).
  const nextTestLeft = nextTopic ? (await topicAttempts(user.id, [{ subject: nextTopic.subject, slug: nextTopic.slug }])).get(nextTopic.key) : undefined;

  // Daily review: prominent when something is due (just under the welcome / continue tiles, which stay
  // first); otherwise a compact, quiet note at the foot of the page.
  const reviewBanner =
    reviewDue === null ? null : reviewDue ? (
      <Link
        href="/review"
        className="flex items-center gap-3 sm:gap-4 rounded-[22px] border border-primary/25 bg-tint hover:border-primary/50 hover:bg-tint-active px-4 sm:px-5 py-4 transition-colors"
      >
        <span className="w-10 h-10 shrink-0 rounded-full inline-flex items-center justify-center bg-primary text-on-solid" aria-hidden>
          {REVIEW_ICON}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold text-ink">Daily review</span>
          <span className="block text-[13px] text-ink-muted">
            {`${reviewDue} question${reviewDue === 1 ? "" : "s"} from your lessons ${reviewDue === 1 ? "is" : "are"} due today. A few minutes keeps them fresh.`}
          </span>
        </span>
        <span className="shrink-0 text-[14px] font-semibold text-primary">Start →</span>
      </Link>
    ) : (
      <Link
        href="/review"
        className="flex items-center gap-3 rounded-[18px] border border-line bg-panel hover:bg-subtle px-4 py-3 transition-colors"
      >
        <span className="w-8 h-8 shrink-0 rounded-full inline-flex items-center justify-center bg-tint text-primary" aria-hidden>
          {REVIEW_ICON}
        </span>
        <span className="min-w-0 flex-1 text-[13px] text-ink-muted">
          <span className="font-semibold text-ink">Daily review</span> · Nothing due today. Quick check questions you answer in your lessons come back here.
        </span>
        <span className="shrink-0 text-[13px] font-semibold text-primary">Open →</span>
      </Link>
    );

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0 space-y-6">
      {/* Two dashboard designs; "Switch dashboard" in the sidebar flips between them (remembered in a cookie). */}
      <div key={layout} className="dash-swap">
        {layout === "classic" ? (
          <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Hero: welcome, continue, stats */}
            <section className={`${glass} relative overflow-hidden lg:col-span-8 min-h-[340px] flex flex-col`}>
              {current && (
                <span className={`pointer-events-none absolute right-10 top-10 hidden sm:inline-flex w-28 h-28 rounded-[28px] border items-center justify-center ${currentMeta?.badge} ${currentMeta?.text}`} aria-hidden>
                  <TopicIcon icon={pathIcon(current.id, current.label)} className="w-14 h-14" />
                </span>
              )}

              <div className="relative p-7 sm:p-9 flex-1">
                <p className="text-[12px] text-ink-muted">{current ? `Continue learning · ${current.label}` : "Get started"}</p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.05] max-w-md [overflow-wrap:anywhere]">
                  Welcome back,
                  <br />
                  {firstName}
                </h1>
                {current && nextTopic ? (
                  <p className="mt-4 text-[14px] text-ink-muted max-w-sm">
                    Next up: <span className="text-ink font-medium">{nextTopic.title}</span>
                    {nextReason && <span className={`block text-[12px] mt-0.5 ${nextReason.tone}`}>{nextReason.text}</span>}
                  </p>
                ) : (
                  <p className="mt-4 text-[14px] text-ink-muted max-w-sm">
                    {current ? "Every topic in this path is at 100%. Time for its master tests." : "Pick the GQ role you're preparing for and start its first topic."}
                  </p>
                )}
                <Link
                  href={current && nextTopic ? `/topics/${nextTopic.subject}/${nextTopic.slug}?path=${current.id}` : current ? `/learning-paths?path=${current.id}` : "/learning-paths"}
                  className="mt-6 inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-on-solid text-[14px] font-semibold shadow-sm hover:bg-primary-hover transition-colors"
                >
                  {current && nextTopic ? "Continue" : current ? "Open path" : "Choose a path"}
                </Link>
              </div>

              {/* Glass stats strip */}
              {allPcts.length > 0 && (
                <div className="relative m-3 mt-0 rounded-[20px] border border-line bg-panel/70 backdrop-blur px-4 sm:px-5 py-4 flex items-center gap-3 sm:gap-4">
                  <div className="flex-1 min-w-0 grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { label: "Tests taken", value: String(allPcts.length), bar: Math.min(100, allPcts.length * 4), cls: "bg-ink-muted" },
                      { label: "Average", value: avgScore === null ? "—" : `${avgScore}%`, bar: avgScore ?? 0, cls: "bg-warning" },
                      { label: "Best", value: bestScore === null ? "—" : `${bestScore}%`, bar: bestScore ?? 0, cls: "bg-success" },
                      { label: "Topics tried", value: String(topicsTried), bar: Math.min(100, topicsTried * 5), cls: "bg-ink-muted" },
                    ].map((s) => (
                      <div key={s.label}>
                        <p className="text-[26px] font-semibold leading-none tabular-nums text-ink">{s.value}</p>
                        <p className="text-[11px] text-ink-muted mt-1.5">{s.label}</p>
                        <span className="mt-1.5 block h-0.5 rounded-full bg-tint overflow-hidden">
                          <span className={`block h-full ${s.cls}`} style={{ width: `${s.bar}%` }} />
                        </span>
                      </div>
                    ))}
                  </div>
                  <Link href="/profile" aria-label="All your results" className="shrink-0 w-10 h-10 rounded-full bg-primary text-on-solid inline-flex items-center justify-center hover:bg-primary-hover transition-colors">
                    <svg viewBox="0 0 16 16" className="w-4 h-4" aria-hidden>
                      <path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              )}
            </section>

            {/* Right column: score chart + next master test */}
            <div className="lg:col-span-4 grid gap-5">
              <section className={`${glass} p-5`}>
                <div className="flex items-baseline justify-between">
                  <h2 className="text-[14px] font-semibold text-ink">Your scores</h2>
                  <span className="text-[11px] text-ink-muted">last {history.length || 0} tests</span>
                </div>
                {history.length >= 2 ? <ScoreChart points={history.map((h) => h.p)} /> : <p className="text-[13px] text-ink-muted mt-6 mb-4">Your scores appear here after a couple of tests.</p>}
              </section>

              <section className={`${glass} p-5 flex items-center gap-4`}>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[14px] font-semibold text-ink">Next test</h2>
                  {current && nextTopic ? (
                    <>
                      <p className="text-[13px] text-ink-muted mt-1 truncate" title={nextTopic.title}>{nextTopic.title}</p>
                      <p className="text-[34px] font-bold leading-tight tabular-nums text-ink mt-1">
                        {missedInMaster(nextTopic) ? "Review" : bestOf.has(nextTopic.key) ? `${bestOf.get(nextTopic.key)}%` : everTried(nextTopic.key) ? "Retry" : "New"}
                        <span className="text-[13px] font-normal text-ink-muted">
                          {" "}
                          {missedInMaster(nextTopic)
                            ? "missed in a master test"
                            : bestOf.has(nextTopic.key)
                              ? "best · aim for 100%"
                              : everTried(nextTopic.key)
                                ? "aim for 100%"
                                : "not tried yet"}
                        </span>
                      </p>
                      <div className="flex items-center gap-3 text-[12px]">
                        <Link href={`/topics/${nextTopic.subject}/${nextTopic.slug}/test?path=${current.id}`} className="font-medium text-ink hover:underline underline-offset-2">
                          Take the test →
                        </Link>
                        {nextTestLeft && <span className="text-ink-soft">{nextTestLeft.left} of {nextTestLeft.total} left</span>}
                      </div>
                    </>
                  ) : current && nextMaster ? (
                    <>
                      <p className="text-[13px] text-ink-muted mt-1">Every topic is at 100%.</p>
                      <Link href={`/learning-paths/${current.id}/master/${nextMaster.domainSlug}`} className="mt-2 inline-block text-[12px] font-medium text-ink hover:underline underline-offset-2">
                        Take the {nextMaster.domain.name} Master →
                      </Link>
                    </>
                  ) : (
                    <p className="text-[13px] text-ink-muted mt-1">Your next topic test shows here once you start a path.</p>
                  )}
                </div>
                {current && nextTopic && (
                  <span className={`w-24 h-24 shrink-0 rounded-[22px] border inline-flex items-center justify-center ${currentMeta?.badge} ${currentMeta?.text}`} aria-hidden>
                    <TopicIcon name={nextTopic.domain} className="w-10 h-10" />
                  </span>
                )}
              </section>
            </div>
          </div>
          </>
        ) : (
          <>
          {/* Bento grid: two rows of three tiles (all the dashboard's headline info). */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 xl:auto-rows-[minmax(300px,auto)]">
            {/* 1 · Welcome + continue: the next step, top left and the first tile to pop in */}
            <section className={`${glass} relative overflow-hidden p-6 flex flex-col`}>
              <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(circle,var(--color-line)_1px,transparent_1.5px)] bg-[length:22px_22px]" aria-hidden />
              <div className="relative flex items-center justify-between gap-3">
                <span className="min-w-0 text-[12px] px-3 py-1 rounded-full border border-line bg-panel text-ink-muted break-words">{current ? current.label : "Continue learning"}</span>
                {current && (
                  <span className={`w-9 h-9 shrink-0 rounded-full border inline-flex items-center justify-center ${currentMeta?.badge} ${currentMeta?.text}`} aria-hidden>
                    <TopicIcon icon={pathIcon(current.id, current.label)} className="w-4 h-4" />
                  </span>
                )}
              </div>
              <h1 className="relative mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight [overflow-wrap:anywhere]">Welcome back, {firstName}</h1>
              {current && nextTopic ? (
                <p className="relative mt-2 mb-5 text-[14px] text-ink-muted">
                  Next up: <span className="text-ink font-medium">{nextTopic.title}</span>
                  {nextReason && <span className={`block text-[12px] mt-0.5 ${nextReason.tone}`}>{nextReason.text}</span>}
                </p>
              ) : (
                <p className="relative mt-2 mb-5 text-[14px] text-ink-muted">
                  {current ? "Every topic in this path is at 100%. Time for its master tests." : "Choose a learning path to begin."}
                </p>
              )}
              <Link
                href={current && nextTopic ? `/topics/${nextTopic.subject}/${nextTopic.slug}?path=${current.id}` : current ? `/learning-paths?path=${current.id}` : "/learning-paths"}
                className="relative mt-auto flex items-center justify-between gap-3 rounded-[16px] border border-line bg-panel pl-5 pr-2 h-14 hover:border-primary/40 transition-colors"
              >
                <span className="text-[14px] font-semibold text-ink">{current && nextTopic ? "Continue the lesson" : current ? "Open path" : "Choose a path"}</span>
                <span className="w-10 h-10 shrink-0 rounded-[12px] bg-primary text-on-solid inline-flex items-center justify-center" aria-hidden>
                  <svg viewBox="0 0 16 16" className="w-4 h-4">
                    <path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </section>

            {/* 2 · Path progress — same card as the other tiles, in ink tones */}
            <section className={`${glass} p-6 flex flex-col text-ink`}>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-[15px] font-semibold">{current ? "Path progress" : "Get started"}</h2>
                {current && (
                  <Link href={`/learning-paths?path=${current.id}`} className="text-[12px] opacity-70 hover:opacity-100 transition-opacity">
                    View path
                  </Link>
                )}
              </div>
              {current ? (
                <>
                  <p className="text-[12px] opacity-70 mt-0.5">
                    {current.label}
                    {currentCount && ` · ${topicCountLabel(currentCount)}`}
                  </p>
                  <div className="relative w-36 h-36 mx-auto my-4">
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden>
                      <circle cx="60" cy="60" r="48" fill="none" strokeWidth="14" stroke="currentColor" className="opacity-15" />
                      {/* In progress (lighter) sits after the topics at 100% (solid), so the ring shows both. */}
                      {pathStats.tried > 0 && (
                        <circle
                          cx="60"
                          cy="60"
                          r="48"
                          fill="none"
                          strokeWidth="14"
                          stroke="currentColor"
                          className="opacity-35"
                          strokeDasharray={`${(pathStats.tried / Math.max(1, pathStats.total)) * 2 * Math.PI * 48} ${2 * Math.PI * 48}`}
                          strokeDashoffset={-((pathStats.mastered / Math.max(1, pathStats.total)) * 2 * Math.PI * 48)}
                        />
                      )}
                      {pathStats.mastered > 0 && (
                        <circle
                          cx="60"
                          cy="60"
                          r="48"
                          fill="none"
                          strokeWidth="14"
                          stroke="currentColor"
                          strokeDasharray={`${(pathStats.mastered / Math.max(1, pathStats.total)) * 2 * Math.PI * 48} ${2 * Math.PI * 48}`}
                        />
                      )}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-[32px] font-bold leading-none tabular-nums">{pathPct}%</span>
                      <span className="text-[11px] opacity-70 mt-1">
                        {pathStats.mastered} of {pathStats.total} at 100%
                      </span>
                    </div>
                  </div>
                  <div className="mt-auto space-y-1.5 text-[12px]">
                    {[
                      { label: "Topics at 100%", n: pathStats.mastered, dot: "opacity-100" },
                      { label: "In progress", n: pathStats.tried, dot: "opacity-35" },
                      { label: "Not started", n: pathStats.total - pathStats.mastered - pathStats.tried, dot: "opacity-15" },
                    ].map((r) => (
                      <div key={r.label} className="flex items-center justify-between border-t border-current/15 pt-1.5 first:border-0 first:pt-0">
                        <span className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-sm bg-current ${r.dot}`} aria-hidden />
                          {r.label}
                        </span>
                        <span className="tabular-nums font-semibold">{r.n}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="mt-3 text-[13px] opacity-80">Pick the GQ role you&apos;re preparing for and start its first topic.</p>
              )}
            </section>

            {/* 3 · Next test */}
            <section className={`${glass} p-6 flex flex-col`}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-[15px] font-semibold text-ink">Next test</h2>
                {current && nextTopic && (
                  <Link
                    href={`/topics/${nextTopic.subject}/${nextTopic.slug}/test?path=${current.id}`}
                    aria-label="Take the test"
                    className="w-10 h-10 shrink-0 rounded-full bg-primary text-on-solid inline-flex items-center justify-center hover:bg-primary-hover transition-colors"
                  >
                    <svg viewBox="0 0 16 16" className="w-4 h-4 -rotate-45" aria-hidden>
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                )}
              </div>
              {current && nextTopic ? (
                <>
                  <p className="text-[13px] text-ink-muted mt-1">{nextTopic.title}</p>
                  {nextTestLeft && (
                    <div className="mt-5 flex flex-wrap gap-2" aria-label={`${nextTestLeft.left} of ${nextTestLeft.total} attempts left`}>
                      {Array.from({ length: nextTestLeft.total }, (_, i) => {
                        const used = i < nextTestLeft.total - nextTestLeft.left;
                        const isNext = i === nextTestLeft.total - nextTestLeft.left;
                        return (
                          <span
                            key={i}
                            className={`flex-1 min-w-12 max-w-14 h-14 rounded-[12px] border text-[11px] inline-flex flex-col items-center justify-center ${
                              isNext ? "bg-primary text-on-solid border-primary font-semibold" : used ? "border-line text-ink-soft line-through" : "border-line text-ink-muted"
                            }`}
                          >
                            <span className="opacity-70">Attempt</span>
                            <span className="text-[15px] font-semibold">{i + 1}</span>
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <div className="mt-auto pt-5 flex flex-wrap items-end gap-x-4 gap-y-2">
                    <span className="text-[36px] sm:text-[44px] font-bold leading-none tabular-nums text-ink">
                      {missedInMaster(nextTopic) ? "Review" : bestOf.has(nextTopic.key) ? `${bestOf.get(nextTopic.key)}%` : everTried(nextTopic.key) ? "Retry" : "New"}
                    </span>
                    <span className="min-w-0 pb-1 pl-4 border-l border-line text-[12px] text-ink-muted leading-snug">
                      {missedInMaster(nextTopic)
                        ? "missed in a master test"
                        : bestOf.has(nextTopic.key)
                          ? "best score · aim for 100%"
                          : everTried(nextTopic.key)
                            ? "aim for 100%"
                            : "not tried yet"}
                      {nextTestLeft && <span className="block">{nextTestLeft.left} of {nextTestLeft.total} attempts left</span>}
                    </span>
                  </div>
                </>
              ) : current && nextMaster ? (
                <>
                  <p className="text-[13px] text-ink-muted mt-1">Every topic is at 100%.</p>
                  <Link href={`/learning-paths/${current.id}/master/${nextMaster.domainSlug}`} className="mt-auto text-[13px] font-medium text-ink hover:underline underline-offset-2">
                    Take the {nextMaster.domain.name} Master →
                  </Link>
                </>
              ) : (
                <p className="text-[13px] text-ink-muted mt-1">Your next topic test shows here once you start a path.</p>
              )}
            </section>

            {/* 4 · Your scores */}
            <section className={`${glass} p-6 flex flex-col`}>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-[15px] font-semibold text-ink">Your scores</h2>
                <span className="text-[11px] text-ink-muted">last {history.length} tests</span>
              </div>
              <p className="mt-3 text-[34px] sm:text-[40px] font-bold leading-none tabular-nums text-ink">
                {avgScore === null ? "—" : `${avgScore}%`}
                <span className="ml-2 text-[13px] font-normal text-ink-muted">average</span>
              </p>
              <div className="mt-auto">
                {history.length >= 2 ? <ScoreChart points={history.map((h) => h.p)} /> : <p className="text-[13px] text-ink-muted mt-6">Your scores appear here after a couple of tests.</p>}
              </div>
            </section>

            {/* 5 · Stats */}
            <section className={`${glass} p-6 flex flex-col`}>
              <h2 className="text-[15px] font-semibold text-ink">Your stats</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 flex-1">
                {[
                  { label: "Tests taken", value: String(allPcts.length), tone: "text-ink" },
                  { label: "Average", value: avgScore === null ? "—" : `${avgScore}%`, tone: avgScore === null ? "text-ink" : scoreTone(avgScore) },
                  { label: "Best", value: bestScore === null ? "—" : `${bestScore}%`, tone: bestScore === null ? "text-ink" : scoreTone(bestScore) },
                  { label: "Topics tried", value: String(topicsTried), tone: "text-ink" },
                ].map((s) => (
                  <div key={s.label} className="rounded-[16px] border border-line bg-subtle p-4 flex flex-col justify-between">
                    <span className="text-[12px] text-ink-muted">{s.label}</span>
                    <span className={`text-[26px] sm:text-[30px] font-bold leading-none tabular-nums ${s.tone}`}>{s.value}</span>
                  </div>
                ))}
              </div>
              <Link href="/profile" className="mt-4 text-[12px] text-ink-muted hover:text-ink transition-colors self-end">
                All your results →
              </Link>
            </section>

            {/* 6 · Recent results (bars) */}
            <DashboardResultsTile
              className={glass}
              bars={[...recent].reverse().map((item) => {
                const label =
                  item.kind === "master"
                    ? masterLabel(item.r)
                    : {
                        title: getTopicBySlug(item.r.subject as Subject, item.r.topic_slug)?.title ?? item.r.topic_slug.replace(/-/g, " "),
                        sub: getSubjectMeta(item.r.subject)?.label ?? item.r.subject,
                      };
                return {
                  key: `${item.kind}-${item.r.id}`,
                  title: label.title,
                  sub: label.sub,
                  pct: pct(item.r.score, item.r.total),
                  master: item.kind === "master",
                  date: new Date(item.r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
                };
              })}
            />
          </div>
          </>
        )}
      </div>

      {reviewDue ? reviewBanner : null}

      {/* Your learning paths, as a list */}
      <section className={`${glass} p-5 sm:p-6`}>
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-[15px] font-semibold text-ink">Your learning paths</h2>
          <Link href="/learning-paths" className="text-[12px] px-3.5 py-1.5 rounded-full bg-tint text-ink-muted hover:text-ink transition-colors">
            All paths →
          </Link>
        </div>
        {pathRows.length === 0 ? (
          <div className="flex flex-wrap gap-2">
            {learningPaths
              .filter((p) => visible.has(p.id))
              .map((p) => (
                <Link key={p.id} href={`/learning-paths?path=${p.id}`} className={`text-[13px] rounded-full border px-3 py-1 ${SUBJECTS[p.id].badge} ${SUBJECTS[p.id].text}`}>
                  {p.label}
                </Link>
              ))}
          </div>
        ) : (
          <>
            <div className="hidden md:grid grid-cols-[minmax(0,1fr)_140px_110px_130px_24px] gap-4 px-3 pb-2 text-[11px] text-ink-soft border-b border-line">
              <span>Path</span>
              <span>Topics at 100%</span>
              <span title="Average of your master test scores in this path">Master average</span>
              <span title="Your last 8 tests in this path (topic and master)">Recent tests</span>
              <span />
            </div>
            <div className="mt-2 space-y-2">
              {pathRows.map(({ c, s, avg, masters, spark }) => {
                const meta = SUBJECTS[c.id as PathId];
                return (
                  <Link
                    key={c.id}
                    href={`/learning-paths?path=${c.id}`}
                    className="grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_140px_110px_130px_24px] items-center gap-4 rounded-[18px] border border-line bg-subtle px-3 py-3 hover:border-primary/40 transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className={`w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-[14px] border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
                        <TopicIcon icon={pathIcon(c.id, c.label)} className="w-6 h-6" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[14px] font-semibold text-ink truncate" title={c.label}>{c.label}</span>
                        <span className="block text-[12px] text-ink-muted">
                          {c.groups.length} domains{s.tried > 0 ? ` · ${s.tried} in progress` : ""}
                        </span>
                        {/* Phones hide the columns on the right, so their numbers show here instead. */}
                        <span className="block md:hidden text-[12px] text-ink-muted">
                          {s.mastered} / {s.total} at 100%
                          {avg !== null && <span className={scoreTone(avg)}> · master avg {avg}%</span>}
                        </span>
                      </span>
                    </span>
                    <span className="hidden md:flex items-center gap-1.5 text-[12px] text-ink">
                      <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden />
                      {s.mastered} / {s.total}
                    </span>
                    <span className={`hidden md:flex items-center gap-1.5 text-[12px] ${avg === null ? "text-ink-soft" : scoreTone(avg)}`} title={avg === null ? "No master tests yet" : undefined}>
                      {avg === null ? (
                        "No masters yet"
                      ) : (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden />
                          {avg}%<span className="text-ink-soft"> · {masters} taken</span>
                        </>
                      )}
                    </span>
                    <span className={`hidden md:block ${meta.text}`}>{spark.length >= 2 ? <Sparkline points={spark} /> : <span className="text-[12px] text-ink-soft">—</span>}</span>
                    <svg viewBox="0 0 16 16" className="w-4 h-4 text-ink-muted justify-self-end" aria-hidden>
                      <path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Recent results (Classic design; the Tiles design shows them in its bar tile). To review lives on the profile. */}
      {layout === "classic" && (
        <div className="grid grid-cols-1 gap-5">

          <section className={`${glass} p-5`}>
            <h2 className="text-[15px] font-semibold text-ink mb-3">Recent results</h2>
            {recent.length === 0 ? (
              <p className="text-[13px] text-ink-muted">No tests taken yet.</p>
            ) : (
              <div className="divide-y divide-line">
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
                    <div key={`${item.kind}-${r.id}`} className="flex items-center justify-between gap-4 py-2.5">
                      <div className="min-w-0">
                        <p className="text-[13px] text-ink truncate">{label.title}</p>
                        <p className={`text-[11px] ${label.text}`}>{label.sub}</p>
                      </div>
                      <span className={`text-[13px] font-bold tabular-nums ${scoreTone(p)}`}>{p}%</span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Master tests taken */}
      {takenMasters.size > 0 && (
        <section className={`${glass} p-5 sm:p-6`}>
          <h2 className="text-[15px] font-semibold text-ink mb-4">Master tests</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
            {[...takenMasters.values()].map(({ spec, attempts }) => {
              const bestP = Math.max(...attempts.map((r) => pct(r.score, r.total)));
              const mLeft = takenLeft.get(spec.key);
              const missed = missedLastTime(spec);
              return (
                <div key={spec.key} className="rounded-[18px] border border-line bg-subtle p-4 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-ink break-words">{spec.domain.name} Master</p>
                      <p className={`text-[12px] ${SUBJECTS[spec.path.id].text}`}>{spec.path.label}</p>
                    </div>
                    <span className={`shrink-0 text-[20px] font-bold tabular-nums ${scoreTone(bestP)}`} title="Best score">{bestP}%</span>
                  </div>
                  <div className="mt-3 space-y-1">
                    {attempts.slice(0, 3).map((r) => (
                      <div key={r.id} className="flex items-center justify-between text-[12px]">
                        <span className="text-ink-muted">{new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
                        <span className={`font-semibold tabular-nums ${scoreTone(pct(r.score, r.total))}`}>{r.score}/{r.total}</span>
                      </div>
                    ))}
                  </div>
                  {missed.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {missed.map((t) => (
                        <Link
                          key={t.slug}
                          href={`/topics/${t.subject}/${t.slug}?path=${spec.path.id}`}
                          className="text-[11px] px-2 py-0.5 rounded-full border border-danger/30 bg-danger-tint text-ink hover:border-danger/60 transition-colors"
                        >
                          {t.title}
                        </Link>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px]">
                    <span className="text-ink-soft">{mLeft ? `${mLeft.left} of ${mLeft.total} left` : ""}</span>
                    {canRetake.has(spec.key) && mLeft && mLeft.left > 0 ? (
                      <Link href={`/learning-paths/${spec.path.id}/master/${spec.domainSlug}`} className="font-medium text-ink hover:underline underline-offset-2">
                        Retake →
                      </Link>
                    ) : (
                      <span className="text-ink-soft">{canRetake.has(spec.key) ? "All tests used" : "No longer available"}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {!reviewDue && reviewBanner}
    </div>
  );
}

/** Smooth SVG path through points (Catmull-Rom → cubic Bézier). */
function smoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x},${c1.y} ${c2.x},${c2.y} ${p2.x},${p2.y}`;
  }
  return d;
}

/** Score line chart (0–100%) with the latest point labelled. */
function ScoreChart({ points }: { points: number[] }) {
  return (
    <>
      <ScoreChartSvg points={points} />
      {/* The same scores as a list for screen readers (the chart is a picture). */}
      <ol className="sr-only" aria-label={`Last ${points.length} test scores, oldest first`}>
        {points.map((p, i) => (
          <li key={i}>Test {i + 1}: {p}%</li>
        ))}
      </ol>
    </>
  );
}

function ScoreChartSvg({ points }: { points: number[] }) {
  const W = 300, H = 150, L = 26, T = 22, B = 14;
  const x = (i: number) => L + (i * (W - L - 8)) / Math.max(1, points.length - 1);
  const y = (v: number) => T + ((100 - v) * (H - T - B)) / 100;
  const pts = points.map((v, i) => ({ x: x(i), y: y(v) }));
  const lastP = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full mt-3" role="img" aria-label={`Last ${points.length} test scores`}>
      {[0, 50, 100].map((g) => (
        <g key={g}>
          <line x1={L} x2={W} y1={y(g)} y2={y(g)} className="stroke-line" strokeDasharray="2 4" />
          <text x={0} y={y(g) + 3} className="fill-ink-soft" fontSize="9">{g}</text>
        </g>
      ))}
      <rect x={lastP.x - 9} y={T - 4} width="18" height={H - T - B + 8} rx="9" className="fill-tint" />
      <path d={smoothPath(pts)} fill="none" className="stroke-ink" strokeWidth="2" strokeLinecap="round" />
      <circle cx={lastP.x} cy={lastP.y} r="4" className="fill-panel stroke-ink" strokeWidth="2" />
      <g transform={`translate(${Math.min(lastP.x, W - 18)}, ${Math.max(lastP.y - 16, 8)})`}>
        <rect x="-17" y="-10" width="34" height="18" rx="9" className="fill-ink" />
        <text x="0" y="3" textAnchor="middle" fontSize="10" fontWeight="600" className="fill-panel">{points[points.length - 1]}%</text>
      </g>
    </svg>
  );
}

/** Tiny trend line for a path's recent topic scores (uses the current text colour). */
function Sparkline({ points }: { points: number[] }) {
  const W = 120, H = 28;
  const pts = points.map((v, i) => ({ x: 2 + (i * (W - 4)) / Math.max(1, points.length - 1), y: 3 + ((100 - v) * (H - 6)) / 100 }));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-[120px] h-7" aria-hidden>
      <path d={smoothPath(pts)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
