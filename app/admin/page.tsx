import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import ActivityCharts from "./daily-chart";
import KpiRow from "./kpi-row";
import CourseBars from "./course-bars";
import { PersonRow } from "./drawer";
import { getOverview, PASS_PCT, QUIET_DAYS, STRUGGLE_PCT, type Overview } from "@/lib/admin/overview";

export const metadata: Metadata = { title: "Overview · Admin" };


const RANGES = [7, 30, 90];

const ATTENTION_BADGE = {
  struggling: { text: "Struggling", tone: "bg-danger-tint text-danger" },
  quiet: { text: "Gone quiet", tone: "bg-warning-tint text-warning" },
  "not-started": { text: "Not started", tone: "bg-tint text-ink-muted" },
} as const;

function ago(iso: string | null) {
  if (!iso) return "never";
  const m = Math.round((Date.now() - Date.parse(iso)) / 60_000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}

/** "↑ 3 vs the 30 days before"; null when the earlier period has nothing to compare against. */
function compare(now: number | null, before: number | null, unit: string, days: number) {
  const span = ` the ${days} days before`;
  if (now == null || before == null || before === 0) return null;
  const d = now - before;
  if (d === 0) return `same as${span}`;
  return `${d > 0 ? "↑" : "↓"} ${Math.abs(d)}${unit} vs${span}`;
}


function Card({ title, action, children, className = "" }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-card border border-line bg-panel ${className}`}>
      {/* The title and its link wrap onto two lines when a phone is too narrow for both. */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 sm:px-6 pt-5">
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
        {action}
      </div>
      <div className="px-4 sm:px-6 pt-4 pb-5">{children}</div>
    </section>
  );
}

const fmtDay = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/** A hardest-question row: opens the question page (answers saved before question IDs can't link). */
function QuestionLink({ id, children }: { id: string | null; children: React.ReactNode }) {
  const cls = "flex items-center gap-3 py-2.5 -mx-2 px-2 rounded-control";
  return id ? (
    <Link href={`/admin/question-bank/q/${id}`} className={`${cls} hover:bg-subtle transition-colors`}>
      {children}
    </Link>
  ) : (
    <div className={cls}>{children}</div>
  );
}

export default async function AdminOverviewPage({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  await requireAdminPage();
  const { range } = await searchParams;
  const days = RANGES.includes(Number(range)) ? Number(range) : 30;
  const o = await getOverview(days);
  const busiest = o.daily.reduce<Overview["daily"][number] | null>((best, d) => (d.tests && (!best || d.tests > best.tests) ? d : best), null);
  const passRate = o.masterAttempts ? Math.round((o.masterPassed / o.masterAttempts) * 100) : null;

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="eyebrow mb-2">Admin</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Overview</h1>
          <p className="text-sm text-ink-muted mt-1">How students are doing across every course. Admins aren&apos;t counted.</p>
        </div>
        <nav className="inline-flex p-1 rounded-track bg-tint" aria-label="Time range">
          {RANGES.map((r) => (
            <Link
              key={r}
              href={`/admin?range=${r}`}
              aria-current={r === days ? "page" : undefined}
              className={`h-8 px-3.5 rounded-control inline-flex items-center text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                r === days ? "bg-panel text-ink shadow-sm" : "text-ink-muted hover:text-ink"
              }`}
            >
              {r} days
            </Link>
          ))}
        </nav>
      </div>

      {o.error && <p className="mb-4 text-xs text-danger">Couldn&apos;t load every test result: {o.error}</p>}

      <KpiRow
        lists={o.lists}
        cards={[
          {
            key: "students",
            label: "Students",
            value: o.students,
            note: o.newStudents ? `+${o.newStudents} joined in ${days} days` : `no one new in ${days} days`,
            tone: o.newStudents ? "up" : undefined,
            listTitle: "Every student, newest first",
          },
          {
            key: "active",
            label: `Active in ${days} days`,
            value: o.active,
            note: [`${o.students ? Math.round((o.active / o.students) * 100) : 0}% of students`, compare(o.active, o.activePrev, "", days)].filter(Boolean).join(" · "),
            listTitle: `Students active in the last ${days} days`,
          },
          {
            key: "tests",
            label: "Tests taken",
            value: o.tests,
            note: compare(o.tests, o.testsPrev, "", days) ?? "No earlier data yet",
            listTitle: `Every test in the last ${days} days`,
          },
          {
            key: "avg",
            label: "Average score",
            value: o.avg == null ? "—" : `${o.avg}%`,
            note: o.avg == null ? "No tests yet" : compare(o.avg, o.avgPrev, " pts", days) ?? "No earlier data yet",
            listTitle: `Each student's average in the last ${days} days, lowest first`,
          },
          {
            key: "master",
            label: `Master tests at ${PASS_PCT}%+`,
            value: passRate == null ? "—" : `${passRate}%`,
            note: `${o.masterPassed} of ${o.masterAttempts} attempts`,
            listTitle: `Master test attempts in the last ${days} days`,
          },
        ]}
      />

      <div className="mt-4 grid gap-4 grid-cols-1 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Card title="Activity">
          {o.tests ? (
            <ActivityCharts
              daily={o.daily}
              since={o.trackingSince}
              summary={`${o.tests} in ${days} days${busiest ? ` · busiest: ${fmtDay(busiest.day)} (${busiest.tests})` : ""}`}
            />
          ) : (
            <p className="py-16 text-center text-sm text-ink-muted">No tests taken in the last {days} days.</p>
          )}
        </Card>

        <Card title="Average score by course" action={<Link href="/admin/learning-paths" className="text-[13px] text-ink-muted hover:text-ink">Manage paths →</Link>}>
          {o.byPath.length ? <CourseBars courses={o.byPath} /> : <p className="py-10 text-center text-sm text-ink-muted">No tests in this range yet.</p>}
        </Card>
      </div>

      <div className="mt-4 grid gap-4 grid-cols-1">
        <Card title="Needs attention" action={<Link href="/admin/attention" className="text-[13px] text-ink-muted hover:text-ink">See all {o.attention.length} →</Link>}>
          {o.attention.length ? (
            <ul className="grid gap-x-10 grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 [&>li]:border-b [&>li]:border-line">
              {o.attention.slice(0, 9).map(({ student: s, reason }) => (
                <li key={s.id}>
                  <PersonRow
                    href={`/admin/users/${s.id}`}
                    name={s.name}
                    sub={reason === "struggling" ? `Average ${s.avg}% across ${s.tests} tests` : reason === "quiet" ? `Last active ${ago(s.lastActive)}` : `Joined ${ago(s.joined)}, nothing yet`}
                    badge={ATTENTION_BADGE[reason]}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-10 text-center text-sm text-ink-muted">Everyone&apos;s on track.</p>
          )}
          <p className="mt-4 text-[12px] text-ink-soft">
            Struggling: average under {STRUGGLE_PCT}%. Gone quiet: nothing for {QUIET_DAYS} days after starting. Not started: no tests, quick checks or challenges yet.
          </p>
        </Card>

        <Card title="Recent activity" action={<Link href="/admin/activity" className="text-[13px] text-ink-muted hover:text-ink">See all activity →</Link>}>
          {o.recent.length ? (
            // One column, newest first, read top to bottom; details wrap instead of being cut off.
            <ul className="divide-y divide-line">
              {o.recent.map((a, i) => (
                <li key={i}>
                  <PersonRow
                    href={a.href ?? `/admin/users/${a.userId}${a.resultId ? `?test=${a.resultId}` : ""}`}
                    name={a.name}
                    sub={`${a.what.replace(/^took an? /, "")} · ${a.where}`}
                    pct={a.pct}
                    side={ago(a.at)}
                    wrap
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-10 text-center text-sm text-ink-muted">Nothing yet.</p>
          )}
        </Card>

        <Card title="Hardest questions" action={<Link href="/admin/question-bank" className="text-[13px] text-ink-muted hover:text-ink">Question bank →</Link>}>
          {o.hardest.length ? (
            <ul className="grid gap-x-10 grid-cols-1 lg:grid-cols-2 [&>li]:border-b [&>li]:border-line">
              {o.hardest.map((q, i) => (
                <li key={i}>
                  <QuestionLink id={q.id}>
                    <span className="w-8 h-8 shrink-0 rounded-full bg-danger-tint text-danger text-[11.5px] font-bold inline-flex items-center justify-center tabular-nums" aria-hidden>
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13.5px] leading-snug text-ink line-clamp-2">{q.question}</span>
                      {q.code && (
                        <code className="mt-1 block max-w-full overflow-hidden whitespace-pre text-ellipsis rounded-control bg-tint px-2 py-1 font-mono text-[11.5px] leading-snug text-ink-muted">{q.code}</code>
                      )}
                      <span className="block mt-1 text-[12px] text-ink-muted [overflow-wrap:anywhere] sm:truncate" title={`${q.where} · ${q.wrong} of ${q.attempts} answers wrong`}>
                        {q.where} · {q.wrong} of {q.attempts} wrong
                      </span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-[15px] font-semibold tabular-nums text-danger">{q.wrongPct}%</span>
                      <span className="block text-[11px] text-ink-soft">wrong</span>
                    </span>
                  </QuestionLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-10 text-center text-sm text-ink-muted">Not enough answers in this range yet (each question needs 5).</p>
          )}
          {o.hardest.length > 0 && (
            <p className="mt-4 text-[12px] text-ink-soft">Ranked by how sure we can be that a question is hard, so questions with only a few answers count for less.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
