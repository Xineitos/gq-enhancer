import { createAdminClient } from "@/lib/supabase/admin";
import { notFound } from "next/navigation";
import Link from "next/link";
import { jsTopics, reactTopics } from "@/lib/topics/data";
import UserActions from "./user-actions";

interface Props {
  params: Promise<{ userId: string }>;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p >= 80) return "text-green-400";
  if (p >= 60) return "text-yellow-400";
  return "text-red-400";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function AdminUserDetailPage({ params }: Props) {
  const { userId } = await params;
  const supabase = createAdminClient();

  const [
    { data: { user }, error: userError },
    { data: topicRows, error: topicError },
    { data: masterRows, error: masterError },
  ] = await Promise.all([
    supabase.auth.admin.getUserById(userId),
    supabase.from("topic_test_results").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
    supabase.from("master_test_results").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
  ]);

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

  const displayName = (user.user_metadata?.full_name as string | undefined) ?? user.email ?? userId;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-600">
        <Link href="/admin" className="hover:text-gray-400 transition-colors">Admin</Link>
        <span>/</span>
        <Link href="/admin/users" className="hover:text-gray-400 transition-colors">Users</Link>
        <span>/</span>
        <span className="text-gray-400 truncate">{displayName}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-white">{displayName}</h1>
          <p className="text-sm text-gray-500 mt-0.5">{user.email}</p>
          <p className="text-xs text-gray-700 mt-0.5">Joined {formatDate(user.created_at)}</p>
        </div>
        <UserActions userId={userId} />
      </div>

      {/* Debug: query error */}
      {queryError && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400">
          Query error: {queryError}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Topic Tests", value: topicResults.length || "—" },
          { label: "Master Tests", value: masterResults.length || "—" },
          { label: "Avg Score", value: avg !== null ? `${avg}%` : "—", p: avg },
          { label: "Best Score", value: best !== null ? `${best}%` : "—", p: best },
        ].map((s) => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-2xl p-4 text-center">
            <p className={`text-xl font-bold mb-1 ${s.p != null ? scoreColor(s.p) : "text-white"}`}>{s.value}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Topics to Review */}
      {masterResults.length > 0 && (() => {
        // Slugs missed in any master test
        const masterMissed = new Set(masterResults.flatMap((r) => (r.missed_topics as string[] | null) ?? []));
        // Slugs weak in topic tests (best < 80% or never attempted)
        const allTopics = [...jsTopics.map(t => ({ ...t, subject: "javascript" })), ...reactTopics.map(t => ({ ...t, subject: "react" }))];
        const weakTopics = allTopics.filter((t) => {
          if (masterMissed.has(t.slug)) return true;
          const attempts = topicMap.get(t.slug) ?? [];
          if (attempts.length === 0) return true;
          return Math.max(...attempts.map(r => pct(r.score, r.total))) < 80;
        });
        return weakTopics.length > 0 ? (
          <section>
            <h2 className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-1">Topics to Review</h2>
            <p className="text-xs text-gray-600 mb-4">Missed in a master test, below 80% on topic tests, or not yet attempted</p>
            <div className="flex flex-wrap gap-2">
              {weakTopics.map((t) => {
                const attempts = topicMap.get(t.slug) ?? [];
                const best = attempts.length > 0 ? Math.max(...attempts.map(r => pct(r.score, r.total))) : null;
                const fromMaster = masterMissed.has(t.slug);
                return (
                  <span key={t.slug} className={`text-xs px-3 py-1.5 rounded-lg border ${
                    t.subject === "javascript"
                      ? "border-yellow-500/20 bg-yellow-500/5 text-yellow-300"
                      : "border-cyan-500/20 bg-cyan-500/5 text-cyan-300"
                  }`}>
                    {t.title}
                    {best !== null && <span className="ml-1.5 opacity-50">{best}%</span>}
                    {fromMaster && <span className="ml-1.5 opacity-40">master</span>}
                  </span>
                );
              })}
            </div>
          </section>
        ) : (
          <section>
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-2">Topics to Review</h2>
            <p className="text-sm text-gray-500">All topics above 80% — GQ ready.</p>
          </section>
        );
      })()}

      {/* Master test history */}
      {masterResults.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Master Tests</h2>
          <div className="rounded-2xl border border-gray-800 overflow-hidden">
            {masterResults.map((r, i) => {
              const p = pct(r.score, r.total);
              const label = r.subject === "combined" ? "Full GQ Master" : r.subject === "javascript" ? "JavaScript Master" : "React Master";
              const missed: string[] = (r.missed_topics as string[] | null) ?? [];
              return (
                <div key={r.id} className={`px-5 py-3.5 ${i < masterResults.length - 1 ? "border-b border-gray-800" : ""}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white">{label}</p>
                      <p className="text-xs text-gray-600">{formatDate(r.created_at)}</p>
                    </div>
                    <span className={`text-sm font-bold ${scoreColor(p)}`}>{r.score}/{r.total} ({p}%)</span>
                  </div>
                  {missed.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {missed.map((slug) => (
                        <span key={slug} className="text-xs px-2 py-0.5 rounded bg-red-500/10 text-red-300 border border-red-500/20">
                          {slug.replace(/-/g, " ")}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* JS topic results */}
      <section>
        <h2 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider mb-4">JavaScript Topics</h2>
        <div className="rounded-2xl border border-gray-800 overflow-hidden">
          {jsTopics.map((t, i) => {
            const attempts = topicMap.get(t.slug) ?? [];
            const bestAttempt = attempts.length > 0 ? attempts.reduce((b, r) => pct(r.score, r.total) > pct(b.score, b.total) ? r : b) : null;
            const bestP = bestAttempt ? pct(bestAttempt.score, bestAttempt.total) : null;
            return (
              <div key={t.slug} className={`flex items-center justify-between px-5 py-3 ${i < jsTopics.length - 1 ? "border-b border-gray-800" : ""}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${attempts.length === 0 ? "bg-gray-700" : bestP! >= 80 ? "bg-green-500" : "bg-orange-500"}`} />
                  <span className="text-sm text-gray-300">{t.title}</span>
                </div>
                <div className="flex items-center gap-4">
                  {attempts.length > 0 ? (
                    <>
                      <span className="text-xs text-gray-600">{attempts.length}x</span>
                      <span className={`text-xs font-semibold ${scoreColor(bestP!)}`}>{bestP}%</span>
                    </>
                  ) : (
                    <span className="text-xs text-gray-700">—</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* React topic results */}
      <section>
        <h2 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-4">React Topics</h2>
        <div className="rounded-2xl border border-gray-800 overflow-hidden">
          {reactTopics.map((t, i) => {
            const attempts = topicMap.get(t.slug) ?? [];
            const bestAttempt = attempts.length > 0 ? attempts.reduce((b, r) => pct(r.score, r.total) > pct(b.score, b.total) ? r : b) : null;
            const bestP = bestAttempt ? pct(bestAttempt.score, bestAttempt.total) : null;
            return (
              <div key={t.slug} className={`flex items-center justify-between px-5 py-3 ${i < reactTopics.length - 1 ? "border-b border-gray-800" : ""}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${attempts.length === 0 ? "bg-gray-700" : bestP! >= 80 ? "bg-green-500" : "bg-orange-500"}`} />
                  <span className="text-sm text-gray-300">{t.title}</span>
                </div>
                <div className="flex items-center gap-4">
                  {attempts.length > 0 ? (
                    <>
                      <span className="text-xs text-gray-600">{attempts.length}x</span>
                      <span className={`text-xs font-semibold ${scoreColor(bestP!)}`}>{bestP}%</span>
                    </>
                  ) : (
                    <span className="text-xs text-gray-700">—</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full history */}
      {topicResults.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Full Topic Test History</h2>
          <div className="rounded-2xl border border-gray-800 overflow-hidden">
            {topicResults.map((r, i) => {
              const p = pct(r.score, r.total);
              return (
                <div key={r.id} className={`flex items-center justify-between px-5 py-3 ${i < topicResults.length - 1 ? "border-b border-gray-800" : ""}`}>
                  <div>
                    <p className="text-sm text-white capitalize">{r.topic_slug.replace(/-/g, " ")}</p>
                    <p className={`text-xs capitalize ${r.subject === "javascript" ? "text-yellow-400" : "text-cyan-400"}`}>{r.subject} · {formatDate(r.created_at)}</p>
                  </div>
                  <span className={`text-sm font-bold ${scoreColor(p)}`}>{r.score}/{r.total} ({p}%)</span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
