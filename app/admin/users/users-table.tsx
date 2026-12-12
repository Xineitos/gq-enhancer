"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export interface UserRow {
  id: string;
  email: string;
  name: string | null;
  admin: boolean;
  topicTests: number;
  masterTests: number;
  avg: number | null;
  /** Learning paths the user has taken topic or master tests in */
  paths: string[];
  /** Custom master paths assigned to the user */
  customPaths: string[];
  createdAt: string;
}

interface Option {
  id: string;
  label: string;
}

/** Sortable columns. The sort lives in the URL as "<column>:<asc|desc>", e.g. "avg:desc". */
type SortCol = "user" | "paths" | "topic" | "master" | "avg" | "joined";
type Dir = "asc" | "desc";
// The direction a column sorts in on its first click: text A→Z, numbers and dates biggest/newest first.
const FIRST_DIR: Record<SortCol, Dir> = { user: "asc", paths: "desc", topic: "desc", master: "desc", avg: "desc", joined: "desc" };
const COLS = Object.keys(FIRST_DIR) as SortCol[];
function parseSort(v: string): { col: SortCol; dir: Dir } {
  const [c, d] = v.split(":");
  return COLS.includes(c as SortCol) ? { col: c as SortCol, dir: d === "asc" ? "asc" : "desc" } : { col: "topic", dir: "desc" };
}

const control =
  "h-10 px-3.5 rounded-full border border-line bg-panel text-[13px] text-ink focus:outline-none focus:border-primary";

/** Admin user list with a filter bar. Filters live in the URL so a filtered view can be bookmarked or shared. */
export default function UsersTable({ rows, paths, customPaths }: { rows: UserRow[]; paths: Option[]; customPaths: Option[] }) {
  const pathLabel = new Map(paths.map((p) => [p.id, p.label]));
  const pathname = usePathname();
  const params = useSearchParams();
  const DEFAULTS: Record<string, string> = { q: "", role: "all", activity: "all", score: "all", lp: "all", cmp: "all", sort: "topic:desc" };
  // Filters are filtered here in the browser; the URL is updated without a server round trip.
  const [f, setF] = useState<Record<string, string>>(() =>
    Object.fromEntries(Object.entries(DEFAULTS).map(([k, d]) => [k, params.get(k) ?? d]))
  );
  const writeUrl = (next: Record<string, string>) => {
    const qs = new URLSearchParams(Object.entries(next).filter(([k, v]) => v && v !== DEFAULTS[k])).toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  };
  const set = (key: string, value: string) => {
    const next = { ...f, [key]: value };
    setF(next);
    writeUrl(next);
  };
  const clear = () => {
    const next = { ...DEFAULTS, sort: f.sort };
    setF(next);
    writeUrl(next);
  };
  const { q, role, activity, score, lp: path, cmp: custom } = f;
  const { col: sortCol, dir: sortDir } = parseSort(f.sort);
  // Click a header: same column flips the direction, a new column starts in its natural direction.
  const sortBy = (col: SortCol) => set("sort", `${col}:${col === sortCol ? (sortDir === "asc" ? "desc" : "asc") : FIRST_DIR[col]}`);
  const filtered = q !== "" || role !== "all" || activity !== "all" || score !== "all" || path !== "all" || custom !== "all";

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = rows.filter((u) => {
      if (needle && !u.email.toLowerCase().includes(needle) && !(u.name ?? "").toLowerCase().includes(needle)) return false;
      if (role === "students" && u.admin) return false;
      if (role === "admins" && !u.admin) return false;
      const tests = u.topicTests + u.masterTests;
      if (activity === "active" && tests === 0) return false;
      if (activity === "inactive" && tests > 0) return false;
      if (score === "high" && !(u.avg !== null && u.avg >= 80)) return false;
      if (score === "mid" && !(u.avg !== null && u.avg >= 60 && u.avg < 80)) return false;
      if (score === "low" && !(u.avg !== null && u.avg < 60)) return false;
      if (score === "none" && u.avg !== null) return false;
      if (path !== "all" && !u.paths.includes(path)) return false;
      if (custom !== "all" && !u.customPaths.includes(custom)) return false;
      return true;
    });
    const label = (u: UserRow) => (u.name ?? u.email).toLowerCase();
    const sign = sortDir === "asc" ? 1 : -1;
    out.sort((a, b) => {
      // Users with no average always go last, whichever direction.
      if (sortCol === "avg" && (a.avg === null) !== (b.avg === null)) return a.avg === null ? 1 : -1;
      const diff =
        sortCol === "user" ? label(a).localeCompare(label(b))
        : sortCol === "paths" ? a.paths.length - b.paths.length
        : sortCol === "topic" ? a.topicTests - b.topicTests
        : sortCol === "master" ? a.masterTests - b.masterTests
        : sortCol === "avg" ? (a.avg ?? 0) - (b.avg ?? 0)
        : a.createdAt.localeCompare(b.createdAt);
      return diff * sign || label(a).localeCompare(label(b));
    });
    return out;
  }, [rows, q, role, activity, score, path, custom, sortCol, sortDir]);

  return (
    <>
      {/* Filters */}
      <section className="mb-5 space-y-2.5" aria-label="Filter users">
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="search"
            value={q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="Search name or email"
            aria-label="Search name or email"
            className={`${control} flex-1 min-w-[240px] placeholder:text-ink-soft`}
          />

          <select value={role} onChange={(e) => set("role", e.target.value)} aria-label="Role" className={control}>
            <option value="all">All roles</option>
            <option value="students">Students</option>
            <option value="admins">Admins</option>
          </select>
          <select value={activity} onChange={(e) => set("activity", e.target.value)} aria-label="Activity" className={control}>
            <option value="all">Any activity</option>
            <option value="active">Has taken tests</option>
            <option value="inactive">No tests yet</option>
          </select>
          <select value={score} onChange={(e) => set("score", e.target.value)} aria-label="Average score" className={control}>
            <option value="all">Any average</option>
            <option value="high">80% and above</option>
            <option value="mid">60–79%</option>
            <option value="low">Under 60%</option>
            <option value="none">No score yet</option>
          </select>
          <select value={path} onChange={(e) => set("lp", e.target.value)} aria-label="Learning path" className={control}>
            <option value="all">Any path</option>
            {paths.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
          <select
            value={custom}
            onChange={(e) => set("cmp", e.target.value)}
            aria-label="Custom master path"
            className={control}
            disabled={customPaths.length === 0}
          >
            <option value="all">{customPaths.length ? "Any custom path" : "No custom paths"}</option>
            {customPaths.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center justify-between px-1 text-xs text-ink-muted">
          <span>
            Showing {shown.length} of {rows.length} users
            {path !== "all" && " · learning path = took a test in it"}
          </span>
          {filtered && (
            <button type="button" onClick={clear} className="text-primary hover:underline">
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* Table */}
      <div className="rounded-card border border-line bg-panel overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 border-b border-line text-[11px] text-ink-soft uppercase tracking-wide">
          {([
            ["user", "User", "col-span-4", "justify-start"],
            ["paths", "Paths", "col-span-3", "justify-start"],
            ["topic", "Topic tests", "col-span-1", "justify-center"],
            ["master", "Master tests", "col-span-1", "justify-center"],
            ["avg", "Avg score", "col-span-2", "justify-start"],
            ["joined", "Joined", "col-span-1", "justify-end"],
          ] as const).map(([col, label, span, align]) => {
            const on = sortCol === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => sortBy(col)}
                title={on ? `Sorted ${sortDir === "asc" ? "ascending" : "descending"} — click to reverse` : `Sort by ${label.toLowerCase()}`}
                className={`${span} flex items-center gap-1 ${align} uppercase tracking-wide outline-none rounded focus-visible:ring-2 focus-visible:ring-primary/20 transition-colors ${on ? "text-ink font-semibold" : "hover:text-ink"}`}
              >
                {label}
                {/* Two small stacked triangles: faint on every column, the active direction drawn solid. */}
                <svg viewBox="0 0 10 14" className="w-2 h-3 shrink-0" aria-hidden>
                  <path d="M5 1 9 5.5H1z" fill="currentColor" className={on && sortDir === "asc" ? "opacity-100" : "opacity-25"} />
                  <path d="M5 13 1 8.5h8z" fill="currentColor" className={on && sortDir === "desc" ? "opacity-100" : "opacity-25"} />
                </svg>
              </button>
            );
          })}
        </div>

        {shown.length === 0 && (
          <div className="px-5 py-10 text-center text-ink-soft text-sm">
            {rows.length === 0 ? "No users yet." : "No users match these filters."}
          </div>
        )}

        {shown.map((u, i) => {
          const display = u.name ?? u.email;
          const initials = display.replace(/[^A-Za-z ]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
          const userPaths = u.paths.map((id) => pathLabel.get(id) ?? id);
          return (
            <Link
              key={u.id}
              href={`/admin/users/${u.id}`}
              className={`grid grid-cols-2 md:grid-cols-12 gap-4 items-center px-5 py-3.5 hover:bg-subtle transition-colors ${i < shown.length - 1 ? "border-b border-line" : ""}`}
            >
              <div className="col-span-2 md:col-span-4 min-w-0 flex items-center gap-3">
                <span className={`w-9 h-9 shrink-0 rounded-full inline-flex items-center justify-center text-[12px] font-semibold ${u.admin ? "bg-primary text-on-solid" : "bg-tint text-ink"}`} aria-hidden>
                  {initials}
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="text-[14px] font-medium text-ink truncate">{display}</span>
                    {u.admin && <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-tint text-ink-muted">Admin</span>}
                  </span>
                  {u.name && <span className="block text-[12px] text-ink-muted truncate">{u.email}</span>}
                </span>
              </div>
              <div className="hidden md:flex md:col-span-3 flex-wrap gap-1 min-w-0">
                {userPaths.length === 0 ? (
                  <span className="text-[12px] text-ink-soft">—</span>
                ) : (
                  <>
                    {userPaths.slice(0, 2).map((p) => (
                      <span key={p} className="text-[11px] px-2 py-0.5 rounded-full border border-line text-ink-muted truncate max-w-[160px]">{p}</span>
                    ))}
                    {userPaths.length > 2 && <span className="text-[11px] px-2 py-0.5 rounded-full bg-tint text-ink-muted">+{userPaths.length - 2}</span>}
                  </>
                )}
              </div>
              <div className="hidden md:block md:col-span-1 text-center text-[14px] text-ink tabular-nums">{u.topicTests > 0 ? u.topicTests : "—"}</div>
              <div className="hidden md:block md:col-span-1 text-center text-[14px] text-ink tabular-nums">{u.masterTests > 0 ? u.masterTests : "—"}</div>
              <div className="md:col-span-2 flex items-center gap-3">
                {u.avg !== null ? (
                  <>
                    <span className={`w-11 text-[14px] font-semibold tabular-nums ${u.avg >= 80 ? "text-success" : u.avg >= 60 ? "text-warning" : "text-danger"}`}>{u.avg}%</span>
                    <span className="flex-1 max-w-[120px] h-1.5 rounded-full bg-tint overflow-hidden" aria-hidden>
                      <span className={`block h-full ${u.avg >= 80 ? "bg-success" : u.avg >= 60 ? "bg-warning" : "bg-danger"}`} style={{ width: `${u.avg}%` }} />
                    </span>
                  </>
                ) : (
                  <span className="text-[13px] text-ink-soft">No score yet</span>
                )}
              </div>
              <div className="md:col-span-1 text-right text-[12px] text-ink-soft">
                {new Date(u.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
