import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { jsTopics, reactTopics, getTopicBySlug, type Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";
import { groupResults } from "@/lib/admin/course-groups";
import Collapsible from "@/components/collapsible";

interface TopicResult {
  id: string;
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
}

interface MasterResult {
  id: string;
  subject: string;
  variant_index: number;
  score: number;
  total: number;
  created_at: string;
  missed_topics: string[];
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p === 100) return "text-green-400";
  if (p >= 80) return "text-yellow-400";
  if (p >= 60) return "text-orange-400";
  return "text-red-400";
}

function scoreBg(p: number) {
  if (p === 100) return "bg-green-500/15 border-green-500/30 text-green-400";
  if (p >= 80) return "bg-yellow-500/15 border-yellow-500/30 text-yellow-400";
  if (p >= 60) return "bg-orange-500/15 border-orange-500/30 text-orange-400";
  return "bg-red-500/15 border-red-500/30 text-red-400";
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
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("master_test_results")
      .select("*")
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
  const pathCourses = groupResults(topicResults.filter((r) => r.subject !== "javascript" && r.subject !== "react"));
  const topicLabel = (subject: string, slug: string) => getTopicBySlug(subject as Subject, slug)?.title ?? slug.replace(/-/g, " ");

  // Group master results by subject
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
      color: "text-yellow-400",
      border: "border-yellow-500/20",
      bg: "bg-yellow-500/5",
      href: "/test/javascript",
      questions: 30,
    },
    {
      subject: "react",
      label: "React Master",
      color: "text-cyan-400",
      border: "border-cyan-500/20",
      bg: "bg-cyan-500/5",
      href: "/test/react",
      questions: 30,
    },
    {
      subject: "combined",
      label: "Full GQ Master",
      color: "text-purple-400",
      border: "border-purple-500/20",
      bg: "bg-purple-500/5",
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
            className="rounded-full ring-2 ring-gray-700"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-300 text-2xl font-bold">
            {displayName[0].toUpperCase()}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-white">{displayName}</h1>
          <p className="text-sm text-gray-500">{user.email}</p>
          <p className="text-xs text-gray-600 mt-0.5">Member since {memberSince}</p>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Tests Taken", value: totalTests > 0 ? totalTests : "—" },
          {
            label: "Avg Score",
            value: avgScore !== null ? `${avgScore}%` : "—",
            colored: avgScore !== null,
            pctVal: avgScore ?? 0,
          },
          {
            label: "Best Score",
            value: bestPct !== null ? `${bestPct}%` : "—",
            colored: bestPct !== null,
            pctVal: bestPct ?? 0,
          },
          { label: "Topics Tried", value: topicsAttempted > 0 ? `${topicsAttempted} / 24` : "—" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-5 text-center"
          >
            <p
              className={`text-2xl font-bold mb-1 ${
                stat.colored ? scoreColor(stat.pctVal!) : "text-white"
              }`}
            >
              {stat.value}
            </p>
            <p className="text-xs text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Master tests */}
      <section>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Master Tests
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {masterSections.map(({ subject, label, color, border, bg, href, questions }) => {
            const attempts = masterMap.get(subject) ?? [];
            const best = bestScore(attempts) as MasterResult | null;
            const bestP = best ? pct(best.score, best.total) : null;

            return (
              <div
                key={subject}
                className={`rounded-2xl border p-5 ${border} ${bg}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-wide ${color}`}>
                      {label}
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5">{questions} questions · 5 variants</p>
                  </div>
                  {bestP !== null && (
                    <span className={`text-lg font-bold ${scoreColor(bestP)}`}>
                      {bestP}%
                    </span>
                  )}
                </div>

                {attempts.length === 0 ? (
                  <p className="text-xs text-gray-600 mb-3">Not attempted yet</p>
                ) : (
                  <div className="space-y-1 mb-3">
                    {attempts.slice(0, 3).map((r) => {
                      const p = pct(r.score, r.total);
                      return (
                        <div key={r.id} className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">{formatDate(r.created_at)}</span>
                          <span className={`text-xs font-semibold ${scoreColor(p)}`}>
                            {r.score}/{r.total} ({p}%)
                          </span>
                        </div>
                      );
                    })}
                    {attempts.length > 3 && (
                      <p className="text-xs text-gray-600">+{attempts.length - 3} more attempts</p>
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

      {/* Topics to Review */}
      {masterResults.length > 0 && (() => {
        const allTopics = [
          ...jsTopics.map(t => ({ ...t, subject: "javascript" as const })),
          ...reactTopics.map(t => ({ ...t, subject: "react" as const })),
        ];
        const masterMissed = new Set(masterResults.flatMap((r) => r.missed_topics ?? []));
        const weakTopics = allTopics.filter((t) => {
          if (masterMissed.has(t.slug)) return true;
          const attempts = topicMap.get(`${t.subject}/${t.slug}`) ?? [];
          if (attempts.length === 0) return true;
          return Math.max(...attempts.map(r => pct(r.score, r.total))) < 80;
        });

        if (weakTopics.length === 0) return (
          <section>
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-2">Topics to Review</h2>
            <p className="text-sm text-gray-500">All topics above 80% — you&apos;re GQ ready.</p>
          </section>
        );

        return (
          <section>
            <h2 className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-1">Topics to Review</h2>
            <p className="text-xs text-gray-600 mb-4">Based on your master test results and topic scores</p>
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
                    className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-colors hover:bg-gray-800/60 ${
                      isJS ? "border-yellow-500/20 bg-yellow-500/5" : "border-cyan-500/20 bg-cyan-500/5"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isJS ? "bg-yellow-500" : "bg-cyan-500"}`} />
                      <span className="text-sm text-gray-200 truncate">{t.title}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                      {fromMaster && (
                        <span className="text-xs text-red-400 opacity-70">missed</span>
                      )}
                      {best !== null ? (
                        <span className={`text-xs font-semibold ${scoreColor(best)}`}>{best}%</span>
                      ) : (
                        <span className="text-xs text-gray-600">not tried</span>
                      )}
                      <span className={`text-xs ${isJS ? "text-yellow-500" : "text-cyan-500"}`}>→</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* Topic results — JS */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
            JavaScript Topics
          </h2>
          <span className="text-xs text-gray-600">
            {jsResults.filter((r) => r.attempts.length > 0).length} / {jsTopics.length} attempted
          </span>
        </div>
        <div className="rounded-2xl border border-gray-800 overflow-hidden">
          {jsResults.map(({ topic, attempts }, i) => {
            const best = bestScore(attempts) as TopicResult | null;
            const bestP = best ? pct(best.score, best.total) : null;
            const isLast = i === jsResults.length - 1;

            return (
              <div
                key={topic.slug}
                className={`flex items-center justify-between px-5 py-3.5 ${
                  !isLast ? "border-b border-gray-800" : ""
                } hover:bg-gray-800/40 transition-colors`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    attempts.length === 0 ? "bg-gray-700" : bestP! >= 80 ? "bg-green-500" : "bg-orange-500"
                  }`} />
                  <span className="text-sm text-gray-300 truncate">{topic.title}</span>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                  {attempts.length > 0 ? (
                    <>
                      <span className="text-xs text-gray-600">{attempts.length}x</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreBg(bestP!)}`}>
                        {bestP}%
                      </span>
                    </>
                  ) : (
                    <span className="text-xs text-gray-700">—</span>
                  )}
                  <Link
                    href={`/topics/javascript/${topic.slug}/test`}
                    className="text-xs text-gray-600 hover:text-indigo-400 transition-colors"
                  >
                    Test →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Topic results — React */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
            React Topics
          </h2>
          <span className="text-xs text-gray-600">
            {reactResults.filter((r) => r.attempts.length > 0).length} / {reactTopics.length} attempted
          </span>
        </div>
        <div className="rounded-2xl border border-gray-800 overflow-hidden">
          {reactResults.map(({ topic, attempts }, i) => {
            const best = bestScore(attempts) as TopicResult | null;
            const bestP = best ? pct(best.score, best.total) : null;
            const isLast = i === reactResults.length - 1;

            return (
              <div
                key={topic.slug}
                className={`flex items-center justify-between px-5 py-3.5 ${
                  !isLast ? "border-b border-gray-800" : ""
                } hover:bg-gray-800/40 transition-colors`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    attempts.length === 0 ? "bg-gray-700" : bestP! >= 80 ? "bg-green-500" : "bg-orange-500"
                  }`} />
                  <span className="text-sm text-gray-300 truncate">{topic.title}</span>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                  {attempts.length > 0 ? (
                    <>
                      <span className="text-xs text-gray-600">{attempts.length}x</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreBg(bestP!)}`}>
                        {bestP}%
                      </span>
                    </>
                  ) : (
                    <span className="text-xs text-gray-700">—</span>
                  )}
                  <Link
                    href={`/topics/react/${topic.slug}/test`}
                    className="text-xs text-gray-600 hover:text-indigo-400 transition-colors"
                  >
                    Test →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Topic results — learning paths */}
      {pathCourses.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Learning Path Topics</h2>
          <div className="space-y-4">
            {pathCourses.map(({ course, groups }) => (
              <Collapsible
                key={course.id}
                defaultOpen
                headerClassName="px-1 py-2"
                title={<span className={`text-sm font-semibold ${course.text}`}>{course.label}</span>}
                meta={<span className="text-xs text-gray-600">{groups.reduce((n, g) => n + g.topics.length, 0)} attempted</span>}
              >
                <div className="rounded-2xl border border-gray-800 overflow-hidden">
                  {groups.flatMap((g) => g.topics).map(({ topic, rows }, i, all) => {
                    const bestP = Math.max(...rows.map((r) => pct(r.score, r.total)));
                    return (
                      <div
                        key={topic.key}
                        className={`flex items-center justify-between px-5 py-3.5 ${i < all.length - 1 ? "border-b border-gray-800" : ""} hover:bg-gray-800/40 transition-colors`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${bestP >= 80 ? "bg-green-500" : "bg-orange-500"}`} />
                          <span className="text-sm text-gray-300 truncate">{topicLabel(topic.subject, topic.slug)}</span>
                        </div>
                        <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                          <span className="text-xs text-gray-600">{rows.length}x</span>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreBg(bestP)}`}>{bestP}%</span>
                          <Link href={`/topics/${topic.subject}/${topic.slug}/test`} className="text-xs text-gray-600 hover:text-indigo-400 transition-colors">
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
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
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
                const subjectColor = isCombined ? "text-purple-400" : getSubjectMeta(r.subject)?.text ?? "text-gray-400";
                const label =
                  r.kind === "master"
                    ? `${isCombined ? "Full GQ" : getSubjectMeta(r.subject)?.label ?? r.subject} Master Test`
                    : topicLabel(r.subject, (r as TopicResult).topic_slug);

                return (
                  <div
                    key={r.id}
                    className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-xl px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm text-white capitalize truncate">{label}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-xs capitalize ${subjectColor}`}>
                          {isCombined ? "JS + React" : r.subject}
                        </span>
                        <span className="text-gray-700 text-xs">·</span>
                        <span className="text-xs text-gray-600">{formatDate(r.created_at)}</span>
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
