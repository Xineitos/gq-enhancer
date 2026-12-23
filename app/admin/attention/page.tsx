import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentStudents, isNotStarted, isQuiet, isStruggling, QUIET_DAYS, STRUGGLE_PCT, type Student } from "@/lib/admin/overview";

export const metadata: Metadata = { title: "Needs attention · Admin" };


function ago(iso: string | null) {
  if (!iso) return "never";
  const d = Math.round((Date.now() - Date.parse(iso)) / 86_400_000);
  return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`;
}

function List({ title, sub, rows, tone, label, why }: { title: string; sub: string; rows: Student[]; tone: string; label: string; why: (s: Student) => string }) {
  return (
    <section className="rounded-card border border-line bg-panel">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 pt-5">
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
        <span className="text-[13px] text-ink-muted tabular-nums">{rows.length}</span>
      </div>
      <p className="px-4 sm:px-6 mt-1 text-[13px] text-ink-muted">{sub}</p>
      <div className="px-4 sm:px-6 pt-3 pb-5">
        {rows.length ? (
          <ul className="divide-y divide-line">
            {rows.map((s) => (
              <li key={s.id}>
                {/* Phones: name, reason and email stack with the badge underneath, all wrapping so nothing
                    runs off the screen. From sm up it's one row with the email and badge on the right. */}
                <Link href={`/admin/users/${s.id}`} className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-3 py-3 -mx-2 px-2 rounded-control hover:bg-subtle transition-colors">
                  <span className="min-w-0 w-full sm:w-auto sm:flex-1">
                    <span className="block text-[14px] font-medium text-ink [overflow-wrap:anywhere] sm:truncate">{s.name}</span>
                    <span className="block text-[12.5px] text-ink-muted sm:truncate" title={`${why(s)}${s.paths.length ? ` · ${s.paths.join(", ")}` : ""}`}>
                      {why(s)}
                      {s.paths.length ? ` · ${s.paths.join(", ")}` : ""}
                    </span>
                    <span className="block sm:hidden text-[12.5px] text-ink-soft [overflow-wrap:anywhere]">{s.email}</span>
                  </span>
                  <span className="hidden sm:inline text-[12.5px] text-ink-soft truncate max-w-[220px]" title={s.email}>{s.email}</span>
                  <span className={`shrink-0 h-6 px-2.5 rounded-full text-[12px] font-semibold inline-flex items-center ${tone}`}>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-10 text-center text-sm text-ink-muted">Nobody here right now.</p>
        )}
      </div>
    </section>
  );
}

export default async function AttentionPage() {
  const students = await getCurrentStudents();
  const struggling = students.filter(isStruggling).sort((a, b) => (a.avg ?? 0) - (b.avg ?? 0));
  const quiet = students
    .filter((s) => isQuiet(s) && !isStruggling(s))
    .sort((a, b) => Date.parse(a.lastActive!) - Date.parse(b.lastActive!));
  // Never started: a different nudge from "come back", so its own list. Longest since joining first.
  const notStarted = students.filter(isNotStarted).sort((a, b) => Date.parse(a.joined) - Date.parse(b.joined));

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="mb-6">
        <p className="eyebrow mb-2">Admin</p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Needs attention</h1>
        <p className="text-sm text-ink-muted mt-1">Students who could use a nudge. Click one to open their profile.</p>
      </div>
      <div className="grid gap-4 grid-cols-1 xl:grid-cols-2 items-start">
        <List
          title="Struggling"
          sub={`Average under ${STRUGGLE_PCT}% across at least 2 tests. Lowest first.`}
          rows={struggling}
          tone="bg-danger-tint text-danger"
          label="Struggling"
          why={(s) => `Average ${s.avg}% across ${s.tests} tests`}
        />
        <List
          title="Gone quiet"
          sub={`Were active, then nothing for ${QUIET_DAYS} days. Longest first.`}
          rows={quiet}
          tone="bg-warning-tint text-warning"
          label="Gone quiet"
          why={(s) => `Last active ${ago(s.lastActive)}`}
        />
        <List
          title="Not started"
          sub="Signed up but no tests, quick checks or challenges yet. Longest since joining first."
          rows={notStarted}
          tone="bg-tint text-ink-muted"
          label="Not started"
          why={(s) => `Joined ${ago(s.joined)}`}
        />
      </div>
    </div>
  );
}
