"use client";

import { useMemo, useState } from "react";
import type { ActivityRow } from "@/lib/admin/overview";
import { PersonRow } from "../drawer";

const KINDS = [
  ["all", "All"],
  ["topic", "Topic tests"],
  ["master", "Master tests"],
  ["challenge", "Challenges"],
] as const;
const RANGES = [
  ["all", "Any time"],
  ["1", "Today"],
  ["7", "7 days"],
  ["30", "30 days"],
  ["90", "90 days"],
] as const;
const SCORES = [
  ["all", "Any score"],
  ["low", "Under 60%"],
  ["mid", "60–79%"],
  ["high", "80%+"],
] as const;
const PAGE = 60;

const dayKey = (iso: string) => new Date(iso).toDateString();
function dayLabel(iso: string) {
  const d = new Date(iso);
  const today = new Date();
  const y = new Date(Date.now() - 86_400_000);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === y.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: d.getFullYear() === today.getFullYear() ? undefined : "numeric" });
}
const time = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="inline-flex flex-wrap max-w-full p-1 rounded-track bg-tint" role="group" aria-label={label}>
      {options.map(([v, t]) => (
        <button
          key={v}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={`h-8 px-3 rounded-control text-[13px] font-medium transition-colors ${value === v ? "bg-panel text-ink shadow-sm" : "text-ink-muted hover:text-ink"}`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

/** Every activity with search, filters and day headings; shows 60 at a time. */
export default function ActivityList({ rows }: { rows: ActivityRow[] }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<(typeof KINDS)[number][0]>("all");
  const [range, setRange] = useState<(typeof RANGES)[number][0]>("all");
  const [score, setScore] = useState<(typeof SCORES)[number][0]>("all");
  const [course, setCourse] = useState("all");
  const [shown, setShown] = useState(PAGE);
  // "Now", read once when the page opens, for the time filters.
  const [now] = useState(() => Date.now());

  const courses = useMemo(() => [...new Set(rows.filter((r) => r.kind !== "challenge").map((r) => r.course))].sort(), [rows]);
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const since = range === "all" ? 0 : range === "1" ? new Date(new Date(now).toDateString()).getTime() : now - Number(range) * 86_400_000;
    return rows.filter(
      (r) =>
        (kind === "all" || r.kind === kind) &&
        (course === "all" || r.course === course) &&
        Date.parse(r.at) >= since &&
        (score === "all" || (r.pct != null && (score === "low" ? r.pct < 60 : score === "mid" ? r.pct >= 60 && r.pct < 80 : r.pct >= 80))) &&
        (!needle || `${r.name} ${r.what} ${r.where}`.toLowerCase().includes(needle))
    );
  }, [rows, q, kind, range, score, course, now]);
  const page = filtered.slice(0, shown);
  const reset = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setShown(PAGE);
  };

  // Group the shown rows by day.
  const groups: { key: string; label: string; rows: ActivityRow[] }[] = [];
  for (const r of page) {
    const k = dayKey(r.at);
    const g = groups[groups.length - 1];
    if (g && g.key === k) g.rows.push(r);
    else groups.push({ key: k, label: dayLabel(r.at), rows: [r] });
  }

  return (
    <section className="rounded-card border border-line bg-panel">
      <div className="flex flex-col gap-3 p-4 sm:p-5 border-b border-line">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={q}
            onChange={(e) => reset(setQ)(e.target.value)}
            placeholder="Search by student, test or topic"
            className="flex-1 min-w-0 sm:min-w-[240px] h-10 rounded-control border border-line bg-subtle px-4 text-[14px] text-ink placeholder:text-ink-soft outline-none focus:border-primary/40"
          />
          <select
            value={course}
            onChange={(e) => reset(setCourse)(e.target.value)}
            className="h-10 min-w-0 max-w-full rounded-control border border-line bg-panel px-3 text-[13px] text-ink"
            aria-label="Course"
          >
            <option value="all">All courses</option>
            {courses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Seg label="Type" value={kind} options={KINDS} onChange={reset(setKind)} />
          <Seg label="When" value={range} options={RANGES} onChange={reset(setRange)} />
          <Seg label="Score" value={score} options={SCORES} onChange={reset(setScore)} />
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-5">
        <p className="pt-4 text-[13px] text-ink-muted">
          {filtered.length} {filtered.length === 1 ? "activity" : "activities"}
          {filtered.length !== rows.length && ` of ${rows.length}`}
        </p>
        {groups.length ? (
          groups.map((g) => (
            <div key={g.key} className="mt-4">
              <h2 className="sticky top-0 z-[1] bg-panel py-2 text-[12px] font-semibold uppercase tracking-wide text-ink-soft">
                {g.label} <span className="font-normal normal-case tracking-normal">· {g.rows.length}</span>
              </h2>
              <ul className="grid gap-x-10 grid-cols-1 lg:grid-cols-2 [&>li]:border-b [&>li]:border-line">
                {g.rows.map((r, i) => (
                  <li key={i}>
                    <PersonRow
                      href={r.href ?? `/admin/users/${r.userId}${r.resultId ? `?test=${r.resultId}` : ""}`}
                      name={r.name}
                      sub={`${r.what.replace(/^took an? /, "")} · ${r.where}`}
                      pct={r.pct}
                      side={time(r.at)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <p className="py-16 text-center text-sm text-ink-muted">Nothing matches these filters.</p>
        )}
        {filtered.length > shown && (
          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => setShown((s) => s + PAGE)}
              className="h-10 px-5 rounded-full border border-line text-[13px] font-medium text-ink hover:bg-subtle transition-colors"
            >
              Show {Math.min(PAGE, filtered.length - shown)} more
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
