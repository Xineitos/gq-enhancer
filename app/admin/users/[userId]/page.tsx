import { createAdminClient } from "@/lib/supabase/admin";
import { notFound } from "next/navigation";
import Link from "next/link";
import { jsTopics, reactTopics } from "@/lib/topics/data";
import UserActions from "./user-actions";
import DarkModeAccess from "./dark-mode-access";
import PathAccess from "./path-access";
import { SUBJECTS } from "@/lib/subjects";
import { learningPaths } from "@/lib/paths/data";
import { getPathSettings, getUserPathOverrides, type PathAccessMode } from "@/lib/paths/access";
import { listCustomMasterPaths, specsFor } from "@/lib/custom-master-paths";
import MasterHistory from "./master-history";
import CustomPathProgress from "./custom-path-progress";
import { getMasterSpec } from "@/lib/pools/master";
import TopicHistory, { type HistoryCourse } from "./topic-history";
import TopicProgress from "./topic-progress";
import { allTopicAttempts } from "@/lib/pools/remaining";
import { groupResults } from "@/lib/admin/course-groups";
import StudentPool from "./student-pool";
import { Suspense } from "react";
import { PoolLayoutSkeleton } from "@/components/admin/pool-skeletons";

interface Props {
  params: Promise<{ userId: string }>;
  searchParams: Promise<{ tab?: string; subject?: string; topic?: string; path?: string; master?: string; cp?: string }>;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p >= 80) return "text-success";
  if (p >= 60) return "text-warning";
  return "text-danger";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function AdminUserDetailPage({ params, searchParams }: Props) {
  const { userId } = await params;
  const { tab, subject: poolSubject, topic: poolTopic, path: poolPath, master: poolMaster, cp: poolCp } = await searchParams;
  const showPool = tab === "pool";
  const supabase = createAdminClient();

  const [
    { data: { user }, error: userError },
    { data: topicRows, error: topicError },
    { data: masterRows, error: masterError },
    testsLeft,
    { data: profileRow },
    pathSettings,
    pathOverrides,
    customPathList,
  ] = await Promise.all([
    supabase.auth.admin.getUserById(userId),
    supabase.from("topic_test_results").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
    supabase.from("master_test_results").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
    // Tests left per topic (pool usage) — only needed on the overview tab.
    showPool ? Promise.resolve(new Map()) : allTopicAttempts(userId),
    // "*" so this still works before migration 015 adds dark_mode_access
    supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
    getPathSettings(),
    getUserPathOverrides(userId),
    listCustomMasterPaths(),
  ]);
  const customPathRows = customPathList.paths.map((c) => ({
    id: c.id,
    name: c.name,
    tests: specsFor(c).length,
    assigned: customPathList.students.get(c.id)?.includes(userId) ?? false,
  }));
  const pathAccessRows = learningPaths.map((p) => {
    const o = pathOverrides.get(p.id);
    return {
      id: p.id,
      label: p.label,
      text: SUBJECTS[p.id].text,
      globalEnabled: pathSettings.get(p.id) ?? true,
      mode: (o === undefined ? "default" : o ? "show" : "hide") as PathAccessMode,
    };
  });
  const darkModeAccess = Boolean((profileRow as { dark_mode_access?: boolean } | null)?.dark_mode_access);

  if (userError || !user) notFound();

  const topicResults = topicRows ?? [];
  const masterResults = masterRows ?? [];
  const queryError = topicError?.message ?? masterError?.message ?? null;

  const allScores = [...topicResults, ...masterResults].map((r) => pct(r.score, r.total));
  const avg = allScores.length > 0 ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : null;
  const best = allScores.length > 0 ? Math.max(...allScores) : null;

  // Group topic results by slug
  const topicMap = new Map<string, typeof topicResults>();
  for (const r of topicResults) {
    topicMap.set(r.topic_slug, [...(topicMap.get(r.topic_slug) ?? []), r]);
  }

  const masterMap = new Map<string, typeof masterResults>();
  for (const r of masterResults) {
    masterMap.set(r.subject, [...(masterMap.get(r.subject) ?? []), r]);
  }

  const history: HistoryCourse[] = groupResults(topicResults).map((c) => ({
    id: c.course.id,
    label: c.course.label,
    text: c.course.text,
    groups: c.groups.map((g) => ({
      name: g.group.name,
      text: g.group.text,
      topics: g.topics.map((t) => ({ key: t.topic.key, title: t.topic.title, rows: t.rows })),
    })),
  }));

  const displayName = (user.user_metadata?.full_name as string | undefined) ?? user.email ?? userId;

  return (
    <div className={`${showPool ? "max-w-[1680px]" : "max-w-[1440px]"} mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10`}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-ink-soft">
        <Link href="/admin" className="hover:text-ink-muted transition-colors">Admin</Link>
        <span>/</span>
        <Link href="/admin/users" className="hover:text-ink-muted transition-colors">Users</Link>
        <span>/</span>
        <span className="text-ink-muted truncate">{displayName}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-ink">{displayName}</h1>
          <p className="text-sm text-ink-muted mt-0.5">{user.email}</p>
          <p className="text-xs text-ink-soft mt-0.5">Joined {formatDate(user.created_at)}</p>
        </div>
        <UserActions userId={userId} />
      </div>

      {/* Two columns on wide screens: access settings down the left, the student's work on the right. */}
      {/* The page is wide enough that the main column keeps (at least) its old width beside the sidebar. */}
      <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)] items-start">
      <aside>
        <PathAccess userId={userId} paths={pathAccessRows} customPaths={customPathRows} />
      </aside>

      <div className="min-w-0 space-y-10">
      <DarkModeAccess userId={userId} initial={darkModeAccess} />

      {/* Tabs */}
      <div className="flex gap-6 border-b border-line">
        {[
          { key: "overview", label: "Overview", href: `/admin/users/${userId}` },
          { key: "pool", label: "Question Pool", href: `/admin/users/${userId}?tab=pool` },
        ].map((t) => {
          const active = (t.key === "pool") === showPool;
          return (
            <Link
              key={t.key}
              href={t.href}
              className={`pb-3 -mb-px border-b-2 text-sm font-medium transition-colors outline-none focus-visible:text-ink ${
                active ? "border-primary/30 text-ink" : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </div>

      {showPool ? (
        <div className="animate-panel-in">
          <Suspense key="pool-tab" fallback={<PoolLayoutSkeleton />}>
            <StudentPool userId={userId} subject={poolSubject} topic={poolTopic} path={poolPath} master={poolMaster} cp={poolCp} />
          </Suspense>
        </div>
      ) : (
      <>

      {/* Debug: query error */}
      {queryError && (
        <div className="bg-danger-tint border border-danger/40 rounded-card px-4 py-3 text-sm text-danger">
          Query error: {queryError}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Topic tests", value: topicResults.length || "—" },
          { label: "Master tests", value: masterResults.length || "—" },
          { label: "Average score", value: avg !== null ? `${avg}%` : "—", p: avg },
          { label: "Best score", value: best !== null ? `${best}%` : "—", p: best },
        ].map((s) => (
          <div key={s.label} className="bg-panel border border-line rounded-card px-5 py-4">
            <p className="text-xs font-medium text-ink-muted">{s.label}</p>
            <p className={`text-[24px] leading-[1.25] font-semibold mt-1 ${s.p != null ? scoreColor(s.p) : "text-ink"}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Topics to Review / Completed Topics */}
      {masterResults.length > 0 && (() => {
        type MasterRow = (typeof masterResults)[number];
        type QR = { reviewSlug: string; chosen: number; correct: number };

        // Per-topic { correct, total } for one master attempt. Uses topic_scores, falling back
        // to question_responses for older rows saved before topic_scores existed.
        const topicScoresOf = (r: MasterRow): Record<string, { correct: number; total: number }> => {
          const saved = r.topic_scores as Record<string, { correct: number; total: number }> | null;
          if (saved && Object.keys(saved).length > 0) return saved;
          const out: Record<string, { correct: number; total: number }> = {};
          for (const q of (r.question_responses as QR[] | null) ?? []) {
            const s = (out[q.reviewSlug] ??= { correct: 0, total: 0 });
            s.total++;
            if (q.chosen === q.correct) s.correct++;
          }
          return out;
        };

        // Latest master test in which each topic was missed (masterResults is newest first).
        const lastMissAt = new Map<string, string>();
        for (const r of masterResults) {
          const missed = new Set<string>((r.missed_topics as string[] | null) ?? []);
          for (const [slug, sc] of Object.entries(topicScoresOf(r))) {
            if (sc.total > 0 && sc.correct < sc.total) missed.add(slug);
          }
          for (const slug of missed) if (!lastMissAt.has(slug)) lastMissAt.set(slug, r.created_at);
        }

        // Topic test attempts only count if taken after the latest master-test miss of that topic.
        // A new miss therefore "resets" the topic: earlier topic scores, even 100%, no longer count.
        const bestSinceMiss = (slug: string) => {
          const since = lastMissAt.get(slug);
          const sinceMs = since ? new Date(since).getTime() : -Infinity;
          const attempts = (topicMap.get(slug) ?? []).filter((r) => new Date(r.created_at).getTime() > sinceMs);
          return attempts.length > 0 ? Math.max(...attempts.map((r) => pct(r.score, r.total))) : null;
        };

        const allTopics = [...jsTopics.map(t => ({ ...t, subject: "javascript" })), ...reactTopics.map(t => ({ ...t, subject: "react" }))];

        // Completed = 100% on the topic test since the latest master-test miss (or ever, if never missed).
        const completedTopics = allTopics.filter((t) => bestSinceMiss(t.slug) === 100);
        // To review = not completed, and missed in a master test, below 80%, or not attempted.
        const weakTopics = allTopics.filter((t) => {
          const best = bestSinceMiss(t.slug);
          if (best === 100) return false;
          return lastMissAt.has(t.slug) || best === null || best < 80;
        });

        const chip = (t: (typeof allTopics)[number], extra: React.ReactNode) => (
          <Link
            key={t.slug}
            href={`/topics/${t.subject}/${t.slug}`}
            className={`text-[14px] px-3.5 py-1.5 rounded-control border transition-colors ${
              "border-line bg-tint text-ink hover:border-ink-muted"
            }`}
          >
            {t.title}
            {extra}
          </Link>
        );

        return (
          <>
            {weakTopics.length > 0 ? (
              <section>
                <h2 className="text-[16px] font-semibold text-danger uppercase tracking-wider mb-1">Topics to Review</h2>
                <p className="text-[14px] text-ink-soft mb-4">Missed in a master test (and not yet 100% on the topic test since), below 80% on topic tests, or not yet attempted</p>
                <div className="flex flex-wrap gap-2">
                  {weakTopics.map((t) => {
                    const best = bestSinceMiss(t.slug);
                    return chip(t, (
                      <>
                        {best !== null && <span className="ml-1.5 opacity-50">{best}%</span>}
                        {lastMissAt.has(t.slug) && <span className="ml-1.5 opacity-40">master</span>}
                      </>
                    ));
                  })}
                </div>
              </section>
            ) : (
              <section>
                <h2 className="text-[16px] font-semibold text-success uppercase tracking-wider mb-2">Topics to Review</h2>
                <p className="text-[16px] text-ink-muted">Nothing left to review — GQ ready.</p>
              </section>
            )}

            {completedTopics.length > 0 && (
              <section>
                <h2 className="text-[16px] font-semibold text-success uppercase tracking-wider mb-1">Completed Topics</h2>
                <p className="text-[14px] text-ink-soft mb-4">Scored 100% on the topic test since the topic was last missed in a master test</p>
                <div className="flex flex-wrap gap-2">
                  {completedTopics.map((t) => chip(t, <span className="ml-1.5 text-success">✓</span>))}
                </div>
              </section>
            )}
          </>
        );
      })()}

      {/* Custom master paths assigned to this student */}
      <CustomPathProgress
        userId={userId}
        paths={customPathList.paths.filter((c) => customPathList.students.get(c.id)?.includes(userId))}
        masterResults={masterResults}
        topicResults={topicResults}
      />

      {/* Master test history */}
      <MasterHistory
        results={masterResults.map((r) => {
          // Domain master tests are keyed "pathId:domainSlug" — name them after the domain and path.
          const [pathId, domainSlug] = ((r.test_key as string | null) ?? "").split(":");
          const spec = pathId && domainSlug ? getMasterSpec(pathId, domainSlug) : null;
          return spec ? { ...r, label: `${spec.domain.name} Master · ${spec.path.label}` } : r;
        })}
      />

      {/* Topic progress: course → group → topic */}
      <TopicProgress
        userId={userId}
        results={topicResults}
        testsLeft={testsLeft}
        masterPaths={masterResults.flatMap((r) => (r.test_key ? [r.test_key.split(":")[0]] : []))}
      />

      {/* Full history */}
      <TopicHistory courses={history} />
      </>
      )}
      </div>
      </div>
    </div>
  );
}
