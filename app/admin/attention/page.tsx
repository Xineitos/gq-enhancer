import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { getCurrentStudents, isNotStarted, isQuiet, isStruggling, QUIET_DAYS, STRUGGLE_PCT, type Student } from "@/lib/admin/overview";

export const metadata: Metadata = { title: "Needs attention · Admin" };


function ago(iso: string | null) {
  if (!iso) return "never";
  const d = Math.round((Date.now() - Date.parse(iso)) / 86_400_000);
  return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`;
}

const action =
  "h-8 px-3 rounded-control border border-line bg-panel inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink hover:bg-subtle transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

const first = (s: Student) => s.name.split(/\s+/)[0] || "there";

/** A ready-to-edit email for each list (opened with mailto:, so the admin reviews it before sending). */
const NUDGES: Record<string, (s: Student) => { subject: string; body: string }> = {
  struggling: (s) => ({
    subject: "Checking in on your Code Prep practice",
    body: `Hi ${first(s)},\n\nI saw your recent Code Prep tests and wanted to check in. Which topics feel hardest right now? Reviewing the lesson for a topic, then retaking its topic test, is usually the quickest way to lift the score.\n\nHappy to help.\n`,
  }),
  quiet: (s) => ({
    subject: "Picking Code Prep back up",
    body: `Hi ${first(s)},\n\nWe haven't seen you on Code Prep for a little while. Your progress is saved, so you can carry on where you left off from the Dashboard. Is anything getting in the way?\n`,
  }),
  "not-started": (s) => ({
    subject: "Getting started with Code Prep",
    body: `Hi ${first(s)},\n\nYour Code Prep account is ready. Open Learning Paths, pick the first topic in your path and read the lesson, then try its topic test. Let me know if you have any questions.\n`,
  }),
};

function List({ title, sub, rows, kind, why }: { title: string; sub: string; rows: Student[]; kind: keyof typeof NUDGES; why: (s: Student) => string }) {
  const nudge = NUDGES[kind];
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
            {rows.map((s) => {
              const mail = nudge(s);
              return (
                <li key={s.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:gap-3">
                  {/* Name, reason and email open the profile; they wrap on phones so nothing runs off the screen.
                      The section heading already says why they're here, so there's no badge, just actions. */}
                  <Link href={`/admin/users/${s.id}`} className="min-w-0 flex-1 -mx-2 px-2 py-1 rounded-control hover:bg-subtle transition-colors">
                    <span className="block text-[14px] font-medium text-ink [overflow-wrap:anywhere] sm:truncate">{s.name}</span>
                    <span className="block text-[12.5px] text-ink-muted sm:truncate" title={`${why(s)}${s.paths.length ? ` · ${s.paths.join(", ")}` : ""}`}>
                      {why(s)}
                      {s.paths.length ? ` · ${s.paths.join(", ")}` : ""}
                    </span>
                    <span className="block text-[12.5px] text-ink-soft [overflow-wrap:anywhere] sm:truncate">{s.email}</span>
                  </Link>
                  <span className="flex shrink-0 flex-wrap gap-2">
                    {s.email && s.email !== "—" && (
                      <a
                        href={`mailto:${s.email}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`}
                        className={action}
                        aria-label={`Email ${s.name} (opens your email app with a message ready to edit)`}
                      >
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>
                        Email
                      </a>
                    )}
                    <Link href={`/admin/users/${s.id}`} className={action} aria-label={`${s.tests ? "View tests" : "View profile"} for ${s.name}`}>
                      {s.tests ? "View tests" : "View profile"}
                    </Link>
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="py-10 text-center text-sm text-ink-muted">Nobody here right now.</p>
        )}
      </div>
    </section>
  );
}

export default async function AttentionPage() {
  await requireAdminPage();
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
          kind="struggling"
          why={(s) => `Average ${s.avg}% across ${s.tests} tests`}
        />
        <List
          title="Gone quiet"
          sub={`Were active, then nothing for ${QUIET_DAYS} days. Longest first.`}
          rows={quiet}
          kind="quiet"
          why={(s) => `Last active ${ago(s.lastActive)}`}
        />
        <List
          title="Not started"
          sub="Signed up but no tests, quick checks or challenges yet. Longest since joining first."
          rows={notStarted}
          kind="not-started"
          why={(s) => `Joined ${ago(s.joined)}`}
        />
      </div>
    </div>
  );
}
