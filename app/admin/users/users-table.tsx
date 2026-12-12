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

type Sort = "active" | "newest" | "oldest" | "name" | "best" | "worst";

const SORTS: { value: Sort; label: string }[] = [
  { value: "active", label: "Most tests taken" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "name", label: "Name A–Z" },
  { value: "best", label: "Highest average" },
  { value: "worst", label: "Lowest average" },
];

const control =
  "h-10 px-3.5 rounded-full border border-line bg-panel text-[13px] text-ink focus:outline-none focus:border-primary";

/** Admin user list with a filter bar. Filters live in the URL so a filtered view can be bookmarked or shared. */
export default function UsersTable({ rows, paths, customPaths }: { rows: UserRow[]; paths: Option[]; customPaths: Option[] }) {
  const pathLabel = new Map(paths.map((p) => [p.id, p.label]));
  const pathname = usePathname();
  const params = useSearchParams();
  const DEFAULTS: Record<string, string> = { q: "", role: "all", activity: "all", score: "all", lp: "all", cmp: "all", sort: "active" };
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
  const sort = f.sort as Sort;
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
    const avgOr = (u: UserRow, empty: number) => u.avg ?? empty;
    out.sort((a, b) => {
      switch (sort) {
        case "newest": return b.createdAt.localeCompare(a.createdAt);
        case "oldest": return a.createdAt.localeCompare(b.createdAt);
        case "name": return label(a).localeCompare(label(b));
        case "best": return avgOr(b, -1) - avgOr(a, -1);
        case "worst": return avgOr(a, 101) - avgOr(b, 101);
        default: return b.topicTests + b.masterTests - (a.topicTests + a.masterTests);
      }
    });
    return out;
  }, [rows, q, role, activity, score, path, custom, sort]);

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
          <select value={sort} onChange={(e) => set("sort", e.target.value)} aria-label="Sort" className={`${control} font-medium`}>
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>Sort: {s.label}</option>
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
          <span className="col-span-4">User</span>
          <span className="col-span-3">Paths</span>
          <span className="col-span-1 text-center">Topic tests</span>
          <span className="col-span-1 text-center">Master tests</span>
          <span className="col-span-2">Avg score</span>
          <span className="col-span-1 text-right">Joined</span>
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
