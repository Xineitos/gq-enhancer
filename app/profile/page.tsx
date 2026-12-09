import { createClient } from "@/lib/supabase/server";
import { visiblePathIds } from "@/lib/paths/access";
import type { PathId } from "@/lib/paths/data";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { jsTopics, reactTopics, getTopicBySlug, type Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";
import { groupResults } from "@/lib/admin/course-groups";
import Collapsible from "@/components/collapsible";
import { getMasterSpec, MASTER_TEST_SIZE, type MasterSpec } from "@/lib/pools/master";
import { masterAttempts } from "@/lib/pools/remaining";
import { SUBJECTS } from "@/lib/subjects";
import { canAccessMasterTest, canAccessTopicOrCustom, customPathHasTopic, customPathTopicSections, customPathsForUser, topicTarget } from "@/lib/custom-master-paths";
import { canAccessSubject } from "@/lib/paths/access";

interface TopicResult {
  id: string;
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  path_id?: string | null;
}

interface MasterResult {
  id: string;
  subject: string;
  variant_index: number;
  score: number;
  total: number;
  created_at: string;
  missed_topics: string[];
  topic_scores?: Record<string, { correct: number; total: number }> | null;
  /** "pathId:domainSlug" for the per-domain master tests; null for the original fixed ones */
  test_key?: string | null;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p === 100) return "text-success";
  if (p >= 80) return "text-warning";
  if (p >= 60) return "text-primary";
  return "text-danger";
}

function scoreBg(p: number) {
  if (p === 100) return "bg-success-tint border-success/40 text-success";
  if (p >= 80) return "bg-warning-tint border-warning/40 text-warning";
  if (p >= 60) return "bg-tint-active border-primary/30 text-primary";
  return "bg-danger-tint border-danger/40 text-danger";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function bestScore(results: TopicResult[] | MasterResult[]) {
  if (!results.length) return null;
  return results.reduce((best, r) =>
    pct(r.score, r.total) > pct(best.score, best.total) ? r : best
  );
}

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: topicRows }, { data: masterRows }] = await Promise.all([
    supabase
      .from("topic_test_results")
      // Only what the profile shows — not the stored question responses.
      .select("id, subject, topic_slug, score, total, created_at, path_id")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("master_test_results")
      .select("id, subject, test_key, variant_index, score, total, created_at, missed_topics, topic_scores")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const topicResults: TopicResult[] = topicRows ?? [];
  const masterResults: MasterResult[] = masterRows ?? [];

  // Aggregate stats
  const totalTests = topicResults.length + masterResults.length;
  const allScores = [...topicResults, ...masterResults].map((r) =>
    pct(r.score, r.total)
  );
  const avgScore =
    allScores.length > 0
      ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
      : null;
  const bestPct =
    allScores.length > 0 ? Math.max(...allScores) : null;

  // Topics attempted (unique slugs)
  const topicsAttempted = new Set(topicResults.map((r) => `${r.subject}/${r.topic_slug}`)).size;

  // Group topic results by subject + slug (path topics can share a slug with other subjects)
  const topicMap = new Map<string, TopicResult[]>();
  for (const r of topicResults) {
    const key = `${r.subject}/${r.topic_slug}`;
    topicMap.set(key, [...(topicMap.get(key) ?? []), r]);
  }
  // Learning-path topic results (JavaScript / React have their own sections below)
  // Learning path sections for paths the student can see, plus topics they reach through a custom
  // master path (their learning path may be hidden; those topics link inside the custom path).
  const [visible, studentCustomPaths] = await Promise.all([visiblePathIds(user.id), customPathsForUser(user.id)]);
  const customFor = (subject: string, slug: string) => studentCustomPaths.find((c) => customPathHasTopic(c, subject, slug));
  const pathCourses = groupResults(topicResults.filter((r) => r.subject !== "javascript" && r.subject !== "react"))
    .map(({ course, groups }) =>
      visible.has(course.id as PathId)
        ? { course, groups, viaCustom: false }
        : {
            course,
            viaCustom: true,
            groups: groups
              .map((g) => ({ ...g, topics: g.topics.filter(({ topic }) => customFor(topic.subject, topic.slug)) }))
              .filter((g) => g.topics.length > 0),
          }
    )
    .filter(({ groups }) => groups.length > 0);
  const testHref = (courseId: string, viaCustom: boolean, subject: string, slug: string) => {
    const cp = viaCustom ? customFor(subject, slug) : undefined;
    return `/topics/${subject}/${slug}/test?path=${courseId}${cp ? `&cp=${cp.id}` : ""}`;
  };
  const topicLabel = (subject: string, slug: string) => getTopicBySlug(subject as Subject, slug)?.title ?? slug.replace(/-/g, " ");

  // Per-domain master tests (learning paths and custom courses), keyed "pathId:domainSlug".
  const domainMasters = new Map<string, { spec: MasterSpec; attempts: MasterResult[] }>();
  for (const r of masterResults) {
    const [pathId, domainSlug] = (r.test_key ?? "").split(":");
    const spec = pathId && domainSlug ? getMasterSpec(pathId, domainSlug) : null;
    if (!spec) continue;
    const entry = domainMasters.get(spec.key) ?? { spec, attempts: [] };
    entry.attempts.push(r);
    domainMasters.set(spec.key, entry);
  }
  const domainSpecs = [...domainMasters.values()].map((m) => m.spec);
  const [domainMasterLeft, accessFlags] = await Promise.all([
    masterAttempts(user.id, domainSpecs),
    Promise.all(domainSpecs.map((sp) => canAccessMasterTest(user.id, sp.path.id, sp.domainSlug))),
  ]);
  // Retake only links to tests the student can still open (path visible or in a custom master path).
  const canRetake = new Set(domainSpecs.filter((_, i) => accessFlags[i]).map((sp) => sp.key));

  // Links must only point at pages the student can open: a student who only has a custom master
  // path can't open JavaScript / React topics outside it (those pages 404 for them).
  const legacyTopics = [
    ...jsTopics.map((t) => ({ subject: "javascript", slug: t.slug })),
    ...reactTopics.map((t) => ({ subject: "react", slug: t.slug })),
  ];
  const [legacyFlags, jsOpen, reactOpen, myCustomPaths] = await Promise.all([
    Promise.all(legacyTopics.map((t) => canAccessTopicOrCustom(user.id, t.subject, t.slug))),
    canAccessSubject(user.id, "javascript"),
    canAccessSubject(user.id, "react"),
    customPathsForUser(user.id),
  ]);
  const openTopic = new Set(legacyTopics.filter((_, i) => legacyFlags[i]).map((t) => `${t.subject}/${t.slug}`));
  const legacyMasterOpen: Record<string, boolean> = { javascript: jsOpen, react: reactOpen, combined: jsOpen && reactOpen };

  // Topics missed in a domain master test's latest attempt, linked to their lesson pages. When the
  // test is part of one of the student's custom master paths, the link stays inside that path.
  const missedLinks = (spec: MasterSpec, latest: MasterResult) => {
    const scores = latest.topic_scores ?? {};
    const cp = myCustomPaths.find((c) => c.tests.some((t) => t.pathId === spec.path.id && t.domainSlug === spec.domainSlug));
    return spec.topics
      .filter((t) => {
        const sc = scores[t.slug];
        return sc ? sc.correct < sc.total : (latest.missed_topics ?? []).includes(t.slug);
      })
      .map((t) => ({
        key: `${t.subject}/${t.slug}`,
        title: t.title,
        href: `/topics/${t.subject}/${t.slug}?path=${spec.path.id}${cp ? `&cp=${cp.id}` : ""}`,
      }));
  };
  // Grouped by learning path, in the order the paths were first taken (results are newest first).
  const domainMastersByPath = new Map<string, { label: string; text: string; tests: { spec: MasterSpec; attempts: MasterResult[] }[] }>();
  for (const m of domainMasters.values()) {
    const g = domainMastersByPath.get(m.spec.path.id) ?? { label: m.spec.path.label, text: SUBJECTS[m.spec.path.id]?.text ?? "text-ink", tests: [] };
    g.tests.push(m);
    domainMastersByPath.set(m.spec.path.id, g);
  }

  // Group master results by subject (the original JavaScript / React / Full GQ master tests)
  const masterMap = new Map<string, MasterResult[]>();
  for (const r of masterResults) {
    const existing = masterMap.get(r.subject) ?? [];
    masterMap.set(r.subject, [...existing, r]);
  }

  const avatarUrl = user.user_metadata?.avatar_url as string | undefined;
  const fullName = user.user_metadata?.full_name as string | undefined;
  const displayName = fullName || user.email?.split("@")[0] || "User";
  const memberSince = formatDate(user.created_at);

  const jsResults = jsTopics.map((t) => ({
    topic: t,
    attempts: topicMap.get(`javascript/${t.slug}`) ?? [],
  }));
  const reactResults = reactTopics.map((t) => ({
    topic: t,
    attempts: topicMap.get(`react/${t.slug}`) ?? [],
  }));

  const masterSections = [
    {
      subject: "javascript",
      label: "JavaScript Master",
      color: "text-warning",
      border: "border-warning/40",
      bg: "bg-warning-tint",
      href: "/test/javascript",
      questions: 30,
    },
    {
      subject: "react",
      label: "React Master",
      color: "text-cyan-700 dark:text-cyan-300",
      border: "border-cyan-200 dark:border-cyan-400/25",
      bg: "bg-cyan-50 dark:bg-cyan-400/10",
      href: "/test/react",
      questions: 30,
    },
    {
      subject: "combined",
      label: "Full GQ Master",
      color: "text-purple-700 dark:text-purple-300",
      border: "border-purple-200 dark:border-purple-400/25",
      bg: "bg-purple-50 dark:bg-purple-400/10",
      href: "/test/master",
      questions: 40,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

      {/* Profile header */}
      <div className="flex items-center gap-5">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={displayName}
            width={64}
            height={64}
            className="rounded-full ring-2 ring-line"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-tint-active border border-primary/30 flex items-center justify-center text-primary text-2xl font-bold">
            {displayName[0].toUpperCase()}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-ink">{displayName}</h1>
          <p className="text-sm text-ink-muted">{user.email}</p>
          <p className="text-xs text-ink-soft mt-0.5">Member since {memberSince}</p>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Tests taken", value: totalTests > 0 ? totalTests : "—" },
          {
            label: "Average score",
            value: avgScore !== null ? `${avgScore}%` : "—",
            colored: avgScore !== null,
            pctVal: avgScore ?? 0,
          },
          {
            label: "Best score",
            value: bestPct !== null ? `${bestPct}%` : "—",
            colored: bestPct !== null,
            pctVal: bestPct ?? 0,
          },
          { label: "Topics tried", value: topicsAttempted > 0 ? topicsAttempted : "—" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-panel border border-line rounded-card px-5 py-4"
          >
            <p className="text-xs font-medium text-ink-muted">{stat.label}</p>
            <p
              className={`text-[24px] leading-[1.25] font-semibold mt-1 ${
                stat.colored ? scoreColor(stat.pctVal!) : "text-ink"
              }`}
            >
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Master tests */}
      {masterSections.some((m) => legacyMasterOpen[m.subject]) && (
      <section>
        <h2 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-4">
          Master Tests
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {masterSections.filter((m) => legacyMasterOpen[m.subject]).map(({ subject, label, color, border, bg, href, questions }) => {
            const attempts = masterMap.get(subject) ?? [];
            const best = bestScore(attempts) as MasterResult | null;
            const bestP = best ? pct(best.score, best.total) : null;

            return (
              <div
                key={subject}
                className={`rounded-card border p-5 ${border} ${bg}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-wide ${color}`}>
                      {label}
                    </p>
                    <p className="text-xs text-ink-soft mt-0.5">{questions} questions · 5 variants</p>
                  </div>
                  {bestP !== null && (
                    <span className={`text-lg font-bold ${scoreColor(bestP)}`}>
                      {bestP}%
                    </span>
                  )}
                </div>

                {attempts.length === 0 ? (
                  <p className="text-xs text-ink-soft mb-3">Not attempted yet</p>
                ) : (
                  <div className="space-y-1 mb-3">
                    {attempts.slice(0, 3).map((r) => {
                      const p = pct(r.score, r.total);
                      return (
                        <div key={r.id} className="flex items-center justify-between">
                          <span className="text-xs text-ink-muted">{formatDate(r.created_at)}</span>
                          <span className={`text-xs font-semibold ${scoreColor(p)}`}>
                            {r.score}/{r.total} ({p}%)
                          </span>
                        </div>
                      );
                    })}
                    {attempts.length > 3 && (
                      <p className="text-xs text-ink-soft">+{attempts.length - 3} more attempts</p>
                    )}
                  </div>
                )}

                <Link
                  href={href}
                  className={`text-xs font-medium ${color} hover:opacity-80 transition-opacity`}
                >
                  {attempts.length === 0 ? "Take test →" : "Retake →"}
                </Link>
              </div>
            );
          })}
        </div>
      </section>
      )}

      {/* Learning path master tests (one per skill area) */}
      {domainMastersByPath.size > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-4">Learning Path Master Tests</h2>
          <div className="space-y-6">
            {[...domainMastersByPath.entries()].map(([pathId, g]) => (
              <div key={pathId}>
                <p className={`text-xs font-semibold mb-2 ${g.text}`}>{g.label}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {g.tests.map(({ spec, attempts }) => {
                    const best = bestScore(attempts) as MasterResult;
                    const bestP = pct(best.score, best.total);
                    const left = domainMasterLeft.get(spec.key);
                    return (
                      <div key={spec.key} className="rounded-card border border-line bg-panel p-5 flex flex-col">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-ink">{spec.domain.name} Master Test</p>
                            <p className="text-xs text-ink-soft mt-0.5">
                              {MASTER_TEST_SIZE} questions
                              {left && ` · ${left.left} of ${left.total} tests left`}
                            </p>
                          </div>
                          <span className={`text-lg font-bold shrink-0 ${scoreColor(bestP)}`}>{bestP}%</span>
                        </div>
                        <div className="space-y-1 mb-3">
                          {attempts.slice(0, 3).map((r) => {
                            const p = pct(r.score, r.total);
                            return (
                              <div key={r.id} className="flex items-center justify-between">
                                <span className="text-xs text-ink-muted">{formatDate(r.created_at)}</span>
                                <span className={`text-xs font-semibold ${scoreColor(p)}`}>
                                  {r.score}/{r.total} ({p}%)
                                </span>
                              </div>
                            );
                          })}
                          {attempts.length > 3 && <p className="text-xs text-ink-soft">+{attempts.length - 3} more attempts</p>}
                        </div>
                        {(() => {
                          const missed = missedLinks(spec, attempts[0]);
                          if (missed.length === 0) return null;
                          return (
                            <div className="mb-3">
                              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Missed last time</p>
                              <div className="flex flex-wrap gap-1.5">
                                {missed.map((m) => (
                                  <Link
                                    key={m.key}
                                    href={m.href}
                                    className="text-xs px-2 py-1 rounded-control border border-danger/40 bg-danger-tint text-danger hover:border-danger transition-colors"
                                  >
                                    {m.title}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          );
                        })()}
                        {canRetake.has(spec.key) && left && left.left > 0 ? (
                          <Link
                            href={`/learning-paths/${spec.path.id}/master/${spec.domainSlug}`}
                            className="mt-auto text-xs font-medium text-primary hover:opacity-80 transition-opacity"
                          >
                            Retake →
                          </Link>
                        ) : (
                          <span className="mt-auto text-xs text-ink-soft">{canRetake.has(spec.key) ? "All tests used" : "No longer available"}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Topics to Review */}
      {masterResults.length > 0 && (() => {
        const allTopics = [
          ...jsTopics.map(t => ({ ...t, subject: "javascript" as const })),
          ...reactTopics.map(t => ({ ...t, subject: "react" as const })),
        ].filter((t) => openTopic.has(`${t.subject}/${t.slug}`));
        if (allTopics.length === 0) return null;
        const masterMissed = new Set(masterResults.filter((r) => !r.test_key).flatMap((r) => r.missed_topics ?? []));
        const weakTopics = allTopics.filter((t) => {
          if (masterMissed.has(t.slug)) return true;
          const attempts = topicMap.get(`${t.subject}/${t.slug}`) ?? [];
          if (attempts.length === 0) return true;
          return Math.max(...attempts.map(r => pct(r.score, r.total))) < 80;
        });

        if (weakTopics.length === 0) return (
          <section>
            <h2 className="text-sm font-semibold text-success uppercase tracking-wider mb-2">Topics to Review</h2>
            <p className="text-sm text-ink-muted">All topics above 80% — you&apos;re GQ ready.</p>
          </section>
        );

        return (
          <section>
            <h2 className="text-sm font-semibold text-danger uppercase tracking-wider mb-1">Topics to Review</h2>
            <p className="text-xs text-ink-soft mb-4">Based on your master test results and topic scores</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {weakTopics.map((t) => {
                const attempts = topicMap.get(`${t.subject}/${t.slug}`) ?? [];
                const best = attempts.length > 0 ? Math.max(...attempts.map(r => pct(r.score, r.total))) : null;
                const fromMaster = masterMissed.has(t.slug);
                const isJS = t.subject === "javascript";
                return (
                  <Link
                    key={t.slug}
                    href={`/topics/${t.subject}/${t.slug}`}
                    className={`flex items-center justify-between px-4 py-3 rounded-card border transition-colors hover:bg-subtle ${
                      isJS ? "border-warning/40 bg-warning-tint" : "border-cyan-200 dark:border-cyan-400/25 bg-cyan-50 dark:bg-cyan-400/10"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isJS ? "bg-warning" : "bg-cyan-600"}`} />
                      <span className="text-sm text-ink truncate">{t.title}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                      {fromMaster && (
                        <span className="text-xs text-danger opacity-70">missed</span>
                      )}
                      {best !== null ? (
                        <span className={`text-xs font-semibold ${scoreColor(best)}`}>{best}%</span>
                      ) : (
                        <span className="text-xs text-ink-soft">not tried</span>
                      )}
                      <span className={`text-xs ${isJS ? "text-warning" : "text-cyan-700 dark:text-cyan-300"}`}>→</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* Topic results — JS */}
      {jsTopics.some((t) => openTopic.has(`javascript/${t.slug}`)) && (
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-ink-muted uppercase tracking-wider">
            JavaScript Topics
          </h2>
          <span className="text-xs text-ink-soft">
            {jsResults.filter((r) => r.attempts.length > 0 && openTopic.has(`javascript/${r.topic.slug}`)).length} / {jsTopics.filter((t) => openTopic.has(`javascript/${t.slug}`)).length} attempted
          </span>
        </div>
        <div className="rounded-card border border-line overflow-hidden">
          {jsResults.filter(({ topic }) => openTopic.has(`javascript/${topic.slug}`)).map(({ topic, attempts }, i, shownJs) => {
            const best = bestScore(attempts) as TopicResult | null;
            const bestP = best ? pct(best.score, best.total) : null;
            const isLast = i === shownJs.length - 1;

            return (
              <div
                key={topic.slug}
                className={`flex items-center justify-between px-5 py-3.5 ${
                  !isLast ? "border-b border-line" : ""
                } hover:bg-subtle transition-colors`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    attempts.length === 0 ? "bg-line" : bestP! >= 80 ? "bg-success" : "bg-primary"
                  }`} />
                  <span className="text-sm text-ink truncate">{topic.title}</span>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                  {attempts.length > 0 ? (
                    <>
                      <span className="text-xs text-ink-soft">{attempts.length}x</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreBg(bestP!)}`}>
                        {bestP}%
                      </span>
                    </>
                  ) : (
                    <span className="text-xs text-ink-soft">—</span>
                  )}
                  <Link
                    href={`/topics/javascript/${topic.slug}/test`}
                    className="text-xs text-ink-soft hover:text-primary transition-colors"
                  >
                    Test →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      )}

      {/* Topic results — React */}
      {reactTopics.some((t) => openTopic.has(`react/${t.slug}`)) && (
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-ink-muted uppercase tracking-wider">
            React Topics
          </h2>
          <span className="text-xs text-ink-soft">
            {reactResults.filter((r) => r.attempts.length > 0 && openTopic.has(`react/${r.topic.slug}`)).length} / {reactTopics.filter((t) => openTopic.has(`react/${t.slug}`)).length} attempted
          </span>
        </div>
        <div className="rounded-card border border-line overflow-hidden">
          {reactResults.filter(({ topic }) => openTopic.has(`react/${topic.slug}`)).map(({ topic, attempts }, i, shownReact) => {
            const best = bestScore(attempts) as TopicResult | null;
            const bestP = best ? pct(best.score, best.total) : null;
            const isLast = i === shownReact.length - 1;

            return (
              <div
                key={topic.slug}
                className={`flex items-center justify-between px-5 py-3.5 ${
                  !isLast ? "border-b border-line" : ""
                } hover:bg-subtle transition-colors`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    attempts.length === 0 ? "bg-line" : bestP! >= 80 ? "bg-success" : "bg-primary"
                  }`} />
                  <span className="text-sm text-ink truncate">{topic.title}</span>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                  {attempts.length > 0 ? (
                    <>
                      <span className="text-xs text-ink-soft">{attempts.length}x</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreBg(bestP!)}`}>
                        {bestP}%
                      </span>
                    </>
                  ) : (
                    <span className="text-xs text-ink-soft">—</span>
                  )}
                  <Link
                    href={`/topics/react/${topic.slug}/test`}
                    className="text-xs text-ink-soft hover:text-primary transition-colors"
                  >
                    Test →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      )}

      {/* Custom master paths: every topic the student's custom paths cover, attempted or not */}
      {studentCustomPaths.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-4">Custom Master Path Topics</h2>
          <div className="space-y-4">
            {studentCustomPaths.map((cp) => {
              const sections = customPathTopicSections(cp);
              const all = sections.flatMap(({ spec, areas }) => areas.flatMap((a) => a.topics.map((t) => ({ spec, t, ...topicTarget(spec.path.id, t) }))));
              const attempted = new Set(all.filter((x) => topicMap.has(`${x.subject}/${x.slug}`)).map((x) => `${x.subject}/${x.slug}`)).size;
              const total = new Set(all.map((x) => `${x.subject}/${x.slug}`)).size;
              return (
                <Collapsible
                  key={cp.id}
                  headerClassName="px-1 py-2"
                  title={<span className="text-sm font-semibold text-ink">{cp.name}</span>}
                  meta={<span className="text-xs text-ink-soft">{attempted} / {total} attempted</span>}
                >
                  <div className="space-y-4 pt-1">
                    {sections.map(({ spec, areas }) => (
                      <div key={spec.key}>
                        <p className="text-xs font-semibold text-ink mb-2">
                          {spec.domain.name}{" "}
                          <span className={`font-medium ${SUBJECTS[spec.path.id]?.text ?? "text-ink-muted"}`}>· {spec.path.label}</span>
                        </p>
                        <div className="rounded-card border border-line overflow-hidden">
                          {areas.flatMap((a) => a.topics).map((t, i, list) => {
                            const { subject, slug } = topicTarget(spec.path.id, t);
                            const attempts = topicMap.get(`${subject}/${slug}`) ?? [];
                            const bestP = attempts.length ? Math.max(...attempts.map((r) => pct(r.score, r.total))) : null;
                            return (
                              <div
                                key={`${subject}/${slug}`}
                                className={`flex items-center justify-between px-5 py-3 ${i < list.length - 1 ? "border-b border-line" : ""} hover:bg-subtle transition-colors`}
                              >
                                <Link href={`/topics/${subject}/${slug}?path=${spec.path.id}&cp=${cp.id}`} className="flex items-center gap-3 min-w-0 group">
                                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${bestP === null ? "bg-line" : bestP >= 80 ? "bg-success" : "bg-primary"}`} />
                                  <span className="text-sm text-ink truncate group-hover:text-primary">{t.title}</span>
                                </Link>
                                <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                                  {bestP !== null ? (
                                    <>
                                      <span className="text-xs text-ink-soft">{attempts.length}x</span>
                                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreBg(bestP)}`}>{bestP}%</span>
                                    </>
                                  ) : (
                                    <span className="text-xs text-ink-soft">—</span>
                                  )}
                                  <Link
                                    href={`/topics/${subject}/${slug}/test?path=${spec.path.id}&cp=${cp.id}`}
                                    className="text-xs text-ink-soft hover:text-primary transition-colors"
                                  >
                                    Test →
                                  </Link>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </Collapsible>
              );
            })}
          </div>
        </section>
      )}

      {/* Topic results — learning paths */}
      {pathCourses.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-4">Learning Path Topics</h2>
          <div className="space-y-4">
            {pathCourses.map(({ course, groups, viaCustom }) => (
              <Collapsible
                key={course.id}
                defaultOpen
                headerClassName="px-1 py-2"
                title={<span className={`text-sm font-semibold ${course.text}`}>{course.label}</span>}
                meta={<span className="text-xs text-ink-soft">{groups.reduce((n, g) => n + g.topics.length, 0)} attempted</span>}
              >
                <div className="rounded-card border border-line overflow-hidden">
                  {groups.flatMap((g) => g.topics).map(({ topic, rows }, i, all) => {
                    const bestP = Math.max(...rows.map((r) => pct(r.score, r.total)));
                    return (
                      <div
                        key={topic.key}
                        className={`flex items-center justify-between px-5 py-3.5 ${i < all.length - 1 ? "border-b border-line" : ""} hover:bg-subtle transition-colors`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${bestP >= 80 ? "bg-success" : "bg-primary"}`} />
                          <span className="text-sm text-ink truncate">{topicLabel(topic.subject, topic.slug)}</span>
                        </div>
                        <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                          <span className="text-xs text-ink-soft">{rows.length}x</span>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreBg(bestP)}`}>{bestP}%</span>
                          <Link href={testHref(course.id, viaCustom, topic.subject, topic.slug)} className="text-xs text-ink-soft hover:text-primary transition-colors">
                            Test →
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Collapsible>
            ))}
          </div>
        </section>
      )}

      {/* Recent activity */}
      {topicResults.length + masterResults.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-4">
            Recent Activity
          </h2>
          <div className="space-y-2">
            {[
              ...topicResults.slice(0, 5).map((r) => ({ ...r, kind: "topic" as const })),
              ...masterResults.slice(0, 5).map((r) => ({ ...r, kind: "master" as const })),
            ]
              .sort(
                (a, b) =>
                  new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
              )
              .slice(0, 8)
              .map((r) => {
                const p = pct(r.score, r.total);
                const isCombined = r.subject === "combined";
                const subjectColor = isCombined ? "text-purple-700 dark:text-purple-300" : getSubjectMeta(r.subject)?.text ?? "text-ink-muted";
                const label =
                  r.kind === "master"
                    ? `${isCombined ? "Full GQ" : getSubjectMeta(r.subject)?.label ?? r.subject} Master Test`
                    : topicLabel(r.subject, (r as TopicResult).topic_slug);

                return (
                  <div
                    key={r.id}
                    className="flex items-center justify-between bg-panel border border-line rounded-card px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm text-ink capitalize truncate">{label}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-xs capitalize ${subjectColor}`}>
                          {isCombined ? "JS + React" : r.subject}
                        </span>
                        <span className="text-ink-soft text-xs">·</span>
                        <span className="text-xs text-ink-soft">{formatDate(r.created_at)}</span>
                      </div>
                    </div>
                    <span className={`text-sm font-bold ml-4 flex-shrink-0 ${scoreColor(p)}`}>
                      {r.score}/{r.total}
                    </span>
                  </div>
                );
              })}
          </div>
        </section>
      )}
    </div>
  );
}
