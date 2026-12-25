import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { learningPaths } from "@/lib/paths/data";
import { getPathSettings } from "@/lib/paths/access";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentStudents } from "@/lib/admin/overview";
import { SUBJECTS } from "@/lib/subjects";
import { pathTopicCount, topicCountLabel } from "@/lib/paths/topic-count";
import { TopicIcon, pathIcon } from "@/components/topic-icon";
import PathToggle from "./path-toggle";
import BulkToggle from "./bulk-toggle";

export const metadata: Metadata = { title: "Manage paths · Admin" };


// Global learning path visibility. Turning a path off hides it — with its lessons, topic tests and
// master tests — from every student. Changing it here clears per-student settings for that path;
// a student's own page can then show or hide it for them alone. Shown as cards or as a list (?view=list).
//
// Each path shows its real reach: how many current students (not admins, not archived) can see it.
// That's the same rule students get in lib/paths/access.ts — a student's own setting wins, otherwise
// the global setting, and a path with no global setting is on.
export default async function AdminLearningPathsPage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  await requireAdminPage();
  const { view: v } = await searchParams;
  const view = v === "list" ? "list" : "grid";
  const [settings, overridesRes, students] = await Promise.all([
    getPathSettings(),
    createAdminClient().from("user_path_access").select("path_id, user_id, visible"),
    getCurrentStudents(),
  ]);

  // Per-student settings: path id → student id → visible. Only current students count towards
  // reach; `cleared` counts every row for the path, as that's what turning it on or off deletes.
  const current = new Set(students.map((s) => s.id));
  const overrides = new Map<string, Map<string, boolean>>();
  const cleared = new Map<string, number>();
  for (const r of overridesRes.data ?? []) {
    cleared.set(r.path_id, (cleared.get(r.path_id) ?? 0) + 1);
    if (!current.has(r.user_id)) continue;
    const o = overrides.get(r.path_id) ?? new Map<string, boolean>();
    o.set(r.user_id, r.visible);
    overrides.set(r.path_id, o);
  }
  const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
  // Students who've taken a test in each course.
  const taking = new Map<string, number>();
  for (const s of students) for (const label of s.paths) taking.set(label, (taking.get(label) ?? 0) + 1);

  const rows = learningPaths.map((p) => {
    const enabled = settings.get(p.id) ?? true;
    const o = overrides.get(p.id) ?? new Map<string, boolean>();
    // Who can see it: their own setting if they have one, else the global setting.
    const reach = students.filter((s) => o.get(s.id) ?? enabled).length;
    let shown = 0;
    for (const v of o.values()) if (v) shown++;
    const hidden = o.size - shown;
    const parts = [hidden && `hidden for ${plural(hidden, "student")}`, shown && `shown for ${hidden ? shown : plural(shown, "student")}`];
    return {
      p,
      meta: SUBJECTS[p.id],
      enabled,
      reach,
      overrides: o.size,
      cleared: cleared.get(p.id) ?? 0,
      count: topicCountLabel(pathTopicCount(p)),
      students: taking.get(p.label) ?? 0,
      own: o.size ? `Overrides: ${parts.filter(Boolean).join(", ")}` : "",
    };
  });
  const on = rows.filter((r) => r.enabled).length;
  const withOverrides = rows.filter((r) => r.overrides > 0).length;
  const clearedAll = rows.reduce((n, r) => n + r.cleared, 0);
  const total = students.length;

  // The course's own colour and icon, as everywhere else in the app.
  const icon = (r: (typeof rows)[number]) => (
    <span className={`w-10 h-10 shrink-0 rounded-control border inline-flex items-center justify-center ${r.meta?.badge ?? "border-line bg-subtle"} ${r.meta?.text ?? "text-ink"} ${r.enabled ? "" : "opacity-50"}`}>
      <TopicIcon icon={pathIcon(r.p.id, r.p.label)} />
    </span>
  );
  // The badge says who actually sees the path: everyone (green), no one (grey) or some (amber).
  const status = (r: (typeof rows)[number]) => {
    const tone = r.reach === total ? (total || r.enabled ? "all" : "none") : r.reach === 0 ? "none" : "some";
    const text =
      tone === "all" ? "Visible to all" : tone === "none" ? "Hidden from all" : r.enabled ? `Visible to ${r.reach} of ${total}` : `Hidden · shown to ${r.reach}`;
    return (
      <span
        title={`${r.reach} of ${plural(total, "current student")} can see this path`}
        className={`inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[12px] font-semibold whitespace-nowrap ${
          tone === "all" ? "bg-success-tint text-success" : tone === "some" ? "bg-warning-tint text-warning" : "bg-tint text-ink-muted"
        }`}
      >
        <i className={`w-1.5 h-1.5 rounded-full ${tone === "all" ? "bg-success" : tone === "some" ? "bg-warning" : "bg-ink-soft"}`} />
        {text}
      </span>
    );
  };
  const toggle = (r: (typeof rows)[number]) => (
    <PathToggle key={`${r.p.id}-${r.enabled}`} pathId={r.p.id} label={r.p.label} initial={r.enabled} students={total} cleared={r.cleared} />
  );
  const name = (r: (typeof rows)[number]) => (
    <h2 className={`text-[15px] font-semibold leading-snug ${r.meta?.text ?? "text-ink"} ${r.enabled ? "" : "opacity-60"}`}>{r.p.label}</h2>
  );
  const facts = (r: (typeof rows)[number]) => `${r.count} · ${plural(r.students, "student")} taking it`;

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Admin</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Manage paths</h1>
          <p className="text-sm text-ink-muted mt-1 max-w-[80ch]">
            Turn a course off to hide it, with its lessons and tests, from every student. To change it for one student only, open them in Students.
            Admins always see every course.
          </p>
          {overridesRes.error && <p className="text-xs text-danger mt-2">Run migration 017_learning_path_access.sql in Supabase to save these settings.</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[13px] text-ink-muted">
            <span className="font-semibold text-ink tabular-nums">{on}</span> of {rows.length} paths on · {plural(withOverrides, "path")} with student overrides
          </span>
          <BulkToggle paths={rows.length} students={total} cleared={clearedAll} />
          <div className="inline-flex p-1 rounded-track bg-tint" role="group" aria-label="View">
            {(["grid", "list"] as const).map((k) => (
              <Link
                key={k}
                href={k === "grid" ? "/admin/learning-paths" : "/admin/learning-paths?view=list"}
                aria-current={view === k ? "true" : undefined}
                title={k === "grid" ? "Cards" : "List"}
                className={`h-8 px-3 rounded-control inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors ${
                  view === k ? "bg-panel text-ink shadow-sm" : "text-ink-muted hover:text-ink"
                }`}
              >
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  {k === "grid" ? (
                    <path d="M2.5 2.5h4v4h-4zM9.5 2.5h4v4h-4zM2.5 9.5h4v4h-4zM9.5 9.5h4v4h-4z" />
                  ) : (
                    <path d="M2.5 4h11M2.5 8h11M2.5 12h11" strokeLinecap="round" />
                  )}
                </svg>
                {k === "grid" ? "Grid" : "List"}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {rows.map((r) => (
            <div key={r.p.id} className={`min-w-0 rounded-card border bg-panel p-4 sm:p-5 flex flex-col ${r.enabled ? "border-line" : "border-dashed border-line-input"}`}>
              <div className="flex items-start gap-3">
                {icon(r)}
                <div className="min-w-0 flex-1">
                  {name(r)}
                  <p className="mt-1 text-[12.5px] text-ink-muted">{facts(r)}</p>
                </div>
                {toggle(r)}
              </div>
              <div className="mt-auto pt-4 flex flex-wrap items-center gap-2 text-[12px]">
                {status(r)}
                {r.own && <span className="min-w-0 text-ink-muted">{r.own}</span>}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-card border border-line bg-panel divide-y divide-line">
          {rows.map((r) => (
            <div key={r.p.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 sm:px-5 py-3.5">
              {icon(r)}
              <div className="min-w-0 flex-1 basis-[180px] sm:basis-[220px]">
                {name(r)}
                <p className="mt-0.5 text-[12.5px] text-ink-muted">{facts(r)}</p>
              </div>
              <span className="hidden lg:block w-[300px] text-[12.5px] text-ink-muted truncate">{r.own}</span>
              <span className="sm:w-[150px]">{status(r)}</span>
              {toggle(r)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
