import type { ReactNode } from "react";
import Image from "next/image";
import { learningPaths } from "@/lib/paths/data";
import { getMasterSpec } from "@/lib/pools/master";
import { resultPathId } from "@/lib/pools/path-topics";
import { getTopicBySlug, type Subject } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";

interface Result {
  id: string;
  subject: string;
  score: number;
  total: number;
  created_at: string;
}
type TopicResult = Result & { topic_slug: string; path_id?: string | null };
type MasterResult = Result & { test_key?: string | null };

const DAY = 24 * 60 * 60 * 1000;
const pct = (r: { score: number; total: number }) => Math.round((r.score / Math.max(1, r.total)) * 100);
const tone = (p: number) => (p === 100 ? "text-perfect" : p >= 80 ? "text-success" : p >= 60 ? "text-warning" : "text-danger");
const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

/** Current time, read once per request. */
function clock() {
  return { now: Date.now(), today: new Date().setHours(0, 0, 0, 0) };
}

/**
 * Analytics header for the profile page: stat cards, a profile card, weekly activity, score
 * breakdown, results by learning path and recent activity — all from the student's own results.
 */
export default function ProfileAnalytics({
  topicResults,
  masterResults,
  name,
  email,
  avatarUrl,
  memberSince,
  side,
}: {
  topicResults: TopicResult[];
  masterResults: MasterResult[];
  name: string;
  email?: string;
  avatarUrl?: string;
  memberSince: string;
  /** Extra cards for the bottom of the right column. */
  side?: ReactNode;
}) {
  const { now, today } = clock();
  const weekAgo = now - 7 * DAY;
  const twoWeeksAgo = now - 14 * DAY;
  const at = (r: Result) => new Date(r.created_at).getTime();
  const all = [...topicResults, ...masterResults];
  const thisWeek = all.filter((r) => at(r) >= weekAgo);
  const lastWeek = all.filter((r) => at(r) >= twoWeeksAgo && at(r) < weekAgo);
  const avgAll = avg(all.map(pct));
  const avgWeek = avg(thisWeek.map(pct));
  const avgLastWeek = avg(lastWeek.map(pct));
  const bestMaster = masterResults.length ? Math.max(...masterResults.map(pct)) : null;

  // Last 7 days, oldest first: topic and master tests per day.
  const days = Array.from({ length: 7 }, (_, i) => {
    const start = today - (6 - i) * DAY;
    const inDay = (r: Result) => at(r) >= start && at(r) < start + DAY;
    return {
      label: new Date(start).toLocaleDateString("en-GB", { weekday: "short" }).slice(0, 1),
      full: new Date(start).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" }),
      topic: topicResults.filter(inDay).length,
      master: masterResults.filter(inDay).length,
    };
  });
  const maxDay = Math.max(1, ...days.map((d) => d.topic + d.master));

  // Score breakdown across every result.
  const buckets = [
    { label: "100%", test: (p: number) => p === 100, bar: "bg-perfect" },
    { label: "80–99%", test: (p: number) => p >= 80 && p < 100, bar: "bg-success" },
    { label: "60–79%", test: (p: number) => p >= 60 && p < 80, bar: "bg-warning" },
    { label: "Under 60%", test: (p: number) => p < 60, bar: "bg-danger" },
  ].map((b) => ({ ...b, n: all.filter((r) => b.test(pct(r))).length }));

  // Tests per learning path (topic tests by the path they were taken from, masters by their key).
  const perPath = new Map<string, number>();
  for (const r of topicResults) perPath.set(resultPathId(r), (perPath.get(resultPathId(r)) ?? 0) + 1);
  for (const r of masterResults) {
    const id = (r.test_key ?? "").split(":")[0];
    if (id) perPath.set(id, (perPath.get(id) ?? 0) + 1);
  }
  const pathRows = [...perPath.entries()]
    .map(([id, n]) => ({ id, n, label: learningPaths.find((p) => p.id === id)?.label }))
    .filter((p): p is { id: string; n: number; label: string } => !!p.label)
    .sort((a, b) => b.n - a.n)
    .slice(0, 5);
  const maxPath = Math.max(1, ...pathRows.map((p) => p.n));

  // Recent activity, newest first.
  const recent = [
    ...topicResults.map((r) => ({ r, kind: "Topic" as const, title: getTopicBySlug(r.subject as Subject, r.topic_slug)?.title ?? r.topic_slug.replace(/-/g, " ") })),
    ...masterResults.map((r) => {
      const [p, d] = (r.test_key ?? "").split(":");
      const spec = p && d ? getMasterSpec(p, d) : null;
      return { r, kind: "Master" as const, title: spec ? `${spec.domain.name} Master` : "Master test" };
    }),
  ]
    .sort((a, b) => at(b.r) - at(a.r))
    .slice(0, 6);

  const card = "rounded-[22px] border border-line bg-panel tile-pop";
  // Cards pop in one after another, roughly left-to-right, top-to-bottom.
  const pop = (ms: number) => ({ animationDelay: `${ms}ms` });
  const stats = [
    { label: "Topic tests", value: topicResults.length, sub: `+${topicResults.filter((r) => at(r) >= weekAgo).length} this week`, icon: "M7 3h10v18H7zM10 8h4M10 12h4M10 16h2" },
    {
      label: "Master tests",
      value: masterResults.length,
      sub: bestMaster === null ? "None taken yet" : `Best ${bestMaster}%`,
      icon: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
    },
    {
      label: "Average score",
      value: avgAll === null ? "—" : `${avgAll}%`,
      sub:
        avgWeek === null
          ? "No tests this week"
          : avgLastWeek === null
            ? `${avgWeek}% this week`
            : `${avgWeek}% this week (${avgWeek - avgLastWeek >= 0 ? "+" : ""}${avgWeek - avgLastWeek} vs last)`,
      icon: "M4 20h16M7 20v-6M12 20V6M17 20v-9",
    },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-5">
      {/* Row 1 — left: stat cards + weekly activity; right: profile card + by path. Both stretch so
          weekly activity and "By learning path" end on the same line. */}
      <div className="min-w-0 space-y-5 xl:space-y-0 xl:flex xl:flex-col xl:gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {stats.map((s, i) => (
            <div key={s.label} className={`${card} p-5`} style={pop(i * 60)}>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 shrink-0 rounded-full bg-tint text-ink inline-flex items-center justify-center" aria-hidden>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.icon} />
                  </svg>
                </span>
                <span className="text-[14px] font-semibold text-ink">{s.label}</span>
              </div>
              <p className="mt-4 text-[30px] font-bold leading-none tabular-nums text-ink">{s.value}</p>
              <p className="mt-2 text-[12px] text-ink-muted">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Weekly activity — grows so its bottom meets the bottom of "By learning path" */}
        <section className={`${card} p-6 xl:flex-1`} style={pop(180)}>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[15px] font-semibold text-ink">Weekly activity</h2>
            <span className="text-[12px] text-ink-muted">Last 7 days</span>
          </div>
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-8 items-end">
            <div className="flex items-end gap-2 sm:gap-3 h-48 border-b border-line pb-2">
              {days.map((d, i) => {
                const total = d.topic + d.master;
                return (
                  <div key={i} className="flex-1 min-w-0 h-full flex flex-col items-center justify-end gap-2" title={`${d.full}: ${d.topic} topic, ${d.master} master`}>
                    <div className="w-full max-w-[34px] flex-1 flex flex-col justify-end rounded-[10px] bg-tint overflow-hidden">
                      {d.master > 0 && <div className="w-full bg-primary" style={{ height: `${(d.master / maxDay) * 100}%` }} />}
                      {d.topic > 0 && <div className="w-full bg-ink/30" style={{ height: `${(d.topic / maxDay) * 100}%` }} />}
                    </div>
                    <span className={`text-[11px] ${i === 6 ? "text-ink font-semibold" : "text-ink-soft"}`}>{d.label}</span>
                    {total > 0 && <span className="sr-only">{total} tests</span>}
                  </div>
                );
              })}
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Tests", value: String(thisWeek.length) },
                  { label: "Average", value: avgWeek === null ? "—" : `${avgWeek}%` },
                  { label: "At 100%", value: String(thisWeek.filter((r) => pct(r) === 100).length) },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-[20px] font-bold tabular-nums text-ink leading-none">{s.value}</p>
                    <p className="text-[11px] text-ink-muted mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-[12px]">
                <p className="flex items-center gap-2 text-ink-muted">
                  <span className="w-3 h-3 rounded-sm bg-ink/30" aria-hidden /> Topic tests
                  <span className="ml-auto text-ink font-medium tabular-nums">{days.reduce((n, d) => n + d.topic, 0)}</span>
                </p>
                <p className="flex items-center gap-2 text-ink-muted">
                  <span className="w-3 h-3 rounded-sm bg-primary" aria-hidden /> Master tests
                  <span className="ml-auto text-ink font-medium tabular-nums">{days.reduce((n, d) => n + d.master, 0)}</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="min-w-0 space-y-5 xl:space-y-0 xl:flex xl:flex-col xl:gap-5">
        <section className={`${card} p-6 text-center shrink-0`} style={pop(90)}>
          {avatarUrl ? (
            <Image src={avatarUrl} alt={name} width={80} height={80} className="mx-auto rounded-full ring-4 ring-tint" />
          ) : (
            <span className="mx-auto w-20 h-20 rounded-full bg-primary text-on-solid text-3xl font-bold inline-flex items-center justify-center ring-4 ring-tint">
              {name[0]?.toUpperCase()}
            </span>
          )}
          <p className="mt-3 text-[17px] font-semibold text-ink [overflow-wrap:anywhere]">{name}</p>
          {/* Long emails wrap on phones and tablets; the wide layout keeps them on one line. */}
          {email && <p className="text-[12px] text-ink-muted [overflow-wrap:anywhere] xl:truncate" title={email}>{email}</p>}
          <p className="mt-4 text-[26px] font-bold tabular-nums text-ink leading-none">{all.length}</p>
          <p className="text-[12px] text-ink-muted mt-1">tests taken · member since {memberSince}</p>
        </section>

        <section className={`${card} p-6 xl:flex-1`} style={pop(220)}>
          <h2 className="text-[15px] font-semibold text-ink">By learning path</h2>
          {pathRows.length === 0 ? (
            <p className="mt-3 text-[13px] text-ink-muted">Take a test to see your paths here.</p>
          ) : (
            <div className="mt-4 space-y-3.5">
              {pathRows.map((p) => (
                <div key={p.id}>
                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <span className={`min-w-0 truncate ${SUBJECTS[p.id as keyof typeof SUBJECTS]?.text ?? "text-ink"}`} title={p.label}>{p.label}</span>
                    <span className="shrink-0 text-ink-muted tabular-nums">{p.n} tests</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-tint overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${(p.n / maxPath) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Row 2 — left: score breakdown + recent activity; right: the page's extra card (master tests),
          pinned to this row's height so its top and bottom line up with recent activity. */}
      <div className="min-w-0">
        {/* Score breakdown · Recent activity */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-5">
          <section className={`${card} p-6`} style={pop(300)}>
            <h2 className="text-[15px] font-semibold text-ink">Score breakdown</h2>
            <div className="mt-4 space-y-3.5">
              {buckets.map((b) => (
                <div key={b.label}>
                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="text-ink">{b.label}</span>
                    <span className="text-ink-muted tabular-nums">
                      {b.n} · {all.length ? Math.round((b.n / all.length) * 100) : 0}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-tint overflow-hidden">
                    <div className={`h-full ${b.bar}`} style={{ width: `${all.length ? (b.n / all.length) * 100 : 0}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={`${card} p-6`} style={pop(360)}>
            <h2 className="text-[15px] font-semibold text-ink">Recent activity</h2>
            {recent.length === 0 ? (
              <p className="mt-3 text-[13px] text-ink-muted">No tests taken yet.</p>
            ) : (
              <div className="mt-3">
                <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] sm:grid-cols-[minmax(0,1fr)_70px_90px] gap-3 pb-2 text-[11px] text-ink-soft border-b border-line">
                  <span>Test</span>
                  <span className="text-right">Score</span>
                  <span className="text-right">When</span>
                </div>
                {recent.map(({ r, kind, title }) => (
                  <div key={`${kind}-${r.id}`} className="grid grid-cols-[minmax(0,1fr)_auto_auto] sm:grid-cols-[minmax(0,1fr)_70px_90px] gap-3 items-center py-2.5 border-b border-line last:border-0">
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className={`w-7 h-7 shrink-0 rounded-[8px] inline-flex items-center justify-center text-[10px] font-semibold ${kind === "Master" ? "bg-primary text-on-solid" : "bg-tint text-ink-muted"}`}>
                        {kind === "Master" ? "M" : "T"}
                      </span>
                      <span className="min-w-0 text-[13px] text-ink break-words sm:truncate" title={title}>{title}</span>
                    </span>
                    <span className={`text-right text-[13px] font-semibold tabular-nums ${tone(pct(r))}`}>{pct(r)}%</span>
                    <span className="text-right text-[12px] text-ink-soft">{new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
      {side && (
        <div className="min-w-0 xl:relative">
          <div className="xl:absolute xl:inset-0">{side}</div>
        </div>
      )}
    </div>
  );
}
