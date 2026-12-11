"use client";

import { useState, useTransition } from "react";
import { setAllUserPathAccess, setUserPathAccess } from "@/app/admin/learning-paths/actions";
import { setAllUserCustomPathAccess, setUserCustomPathAccess } from "@/app/admin/custom-master-paths/actions";
import type { PathAccessMode } from "@/lib/paths/access";

interface PathRow {
  id: string;
  label: string;
  text: string;
  /** Global setting for the path */
  globalEnabled: boolean;
  mode: PathAccessMode;
}

export interface CustomPathRow {
  id: string;
  name: string;
  tests: number;
  assigned: boolean;
}

const MODES: { mode: PathAccessMode; label: string }[] = [
  { mode: "default", label: "Default" },
  { mode: "show", label: "Show" },
  { mode: "hide", label: "Hide" },
];

/** Per-student learning path access: follow the global setting, or always show / hide a path. */
export default function PathAccess({ userId, paths, customPaths = [] }: { userId: string; paths: PathRow[]; customPaths?: CustomPathRow[] }) {
  const [assigned, setAssigned] = useState<Record<string, boolean>>(() => Object.fromEntries(customPaths.map((c) => [c.id, c.assigned])));
  const [modes, setModes] = useState<Record<string, PathAccessMode>>(() => Object.fromEntries(paths.map((p) => [p.id, p.mode])));
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function choose(pathId: string, mode: PathAccessMode) {
    const previous = modes[pathId];
    if (previous === mode) return;
    setModes((m) => ({ ...m, [pathId]: mode }));
    setError(null);
    start(async () => {
      const res = await setUserPathAccess(userId, pathId, mode);
      if (!res.ok) {
        setModes((m) => ({ ...m, [pathId]: previous }));
        setError(res.message);
      }
    });
  }

  // Custom master paths reach only the students they're assigned to: Show assigns, Hide unassigns.
  function chooseCustom(id: string, next: boolean) {
    if (assigned[id] === next) return;
    setAssigned((a) => ({ ...a, [id]: next }));
    setError(null);
    start(async () => {
      const res = await setUserCustomPathAccess(userId, id, next);
      if (!res.ok) {
        setAssigned((a) => ({ ...a, [id]: !next }));
        setError(res.message);
      }
    });
  }

  // Bulk: every learning path for this student to the same mode.
  function chooseAll(mode: PathAccessMode) {
    const previous = modes;
    setModes(Object.fromEntries(paths.map((p) => [p.id, mode])));
    setError(null);
    start(async () => {
      const res = await setAllUserPathAccess(userId, mode);
      if (!res.ok) {
        setModes(previous);
        setError(res.message);
      }
    });
  }

  // Bulk: assign or unassign every custom master path.
  function chooseAllCustom(next: boolean) {
    const previous = assigned;
    setAssigned(Object.fromEntries(customPaths.map((c) => [c.id, next])));
    setError(null);
    start(async () => {
      const res = await setAllUserCustomPathAccess(userId, next);
      if (!res.ok) {
        setAssigned(previous);
        setError(res.message);
      }
    });
  }

  // Compact sidebar layout: each path is a name line plus a full-width three-way switch.
  const track = "grid bg-tint rounded-track p-0.5 gap-0.5";
  const seg = (selected: boolean) =>
    `h-6 text-[11px] rounded-control transition-colors disabled:cursor-wait truncate px-1 ${
      selected ? "bg-panel text-ink font-semibold shadow-segment" : "text-ink-muted hover:text-ink"
    }`;
  const bulkBtn =
    "h-6 text-[11px] rounded-control text-ink-muted hover:text-ink hover:bg-panel transition-colors disabled:opacity-50 disabled:cursor-wait";

  const visibleCount = paths.filter((p) => modes[p.id] === "show" || (modes[p.id] === "default" && p.globalEnabled)).length;

  return (
    <section className="bg-panel border border-line rounded-card overflow-hidden">
      <div className="px-4 pt-4 pb-3 border-b border-line">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-sm font-bold text-ink">Path access</p>
          <span className="text-[11px] text-ink-muted">{visibleCount} of {paths.length} visible</span>
        </div>
        <p className="text-[11px] leading-snug text-ink-muted mt-1">
          Default follows the global setting (Admin · Learning paths). Show and Hide apply to this student only.
        </p>
        {error && <p className="text-xs text-danger mt-1.5">{error}</p>}
        <p className="text-[11px] font-medium text-ink-muted mt-3 mb-1">All learning paths</p>
        <div className={`${track} grid-cols-3`}>
          <button type="button" disabled={pending} onClick={() => chooseAll("default")} className={bulkBtn}>Default</button>
          <button type="button" disabled={pending} onClick={() => chooseAll("show")} className={bulkBtn}>Show all</button>
          <button type="button" disabled={pending} onClick={() => chooseAll("hide")} className={bulkBtn}>Hide all</button>
        </div>
      </div>

      <ul className="divide-y divide-line">
        {paths.map((p) => {
          const mode = modes[p.id];
          const visible = mode === "show" || (mode === "default" && p.globalEnabled);
          return (
            <li key={p.id} className="px-4 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className={`text-[13px] font-semibold truncate ${visible ? p.text : "text-ink-muted"}`} title={p.label}>
                  {p.label}
                </p>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 text-[11px] ${visible ? "text-ink" : "text-ink-muted"}`}
                  title={mode === "default" ? `Global setting is ${p.globalEnabled ? "on" : "off"}` : "Set for this student"}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${visible ? "bg-ink" : "border border-ink-muted"}`} aria-hidden />
                  {visible ? "Visible" : "Hidden"}
                </span>
              </div>
              <div role="radiogroup" aria-label={`${p.label} access`} className={`${track} grid-cols-3 mt-1.5`}>
                {MODES.map((m) => {
                  const selected = mode === m.mode;
                  return (
                    <button
                      key={m.mode}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      disabled={pending}
                      onClick={() => choose(p.id, m.mode)}
                      className={seg(selected)}
                    >
                      {m.mode === "default" ? `Default · ${p.globalEnabled ? "on" : "off"}` : m.label}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>

      {customPaths.length > 0 && (
        <>
          <div className="px-4 pt-3 pb-2.5 border-y border-line bg-subtle">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">Custom master paths</p>
            <p className="text-[11px] leading-snug text-ink-muted mt-0.5">Only assigned students see these. Show assigns, Hide removes.</p>
            <div className={`${track} grid-cols-2 mt-2`}>
              <button type="button" disabled={pending} onClick={() => chooseAllCustom(true)} className={bulkBtn}>Show all</button>
              <button type="button" disabled={pending} onClick={() => chooseAllCustom(false)} className={bulkBtn}>Hide all</button>
            </div>
          </div>
          <ul className="divide-y divide-line">
            {customPaths.map((c) => {
              const on = assigned[c.id];
              return (
                <li key={c.id} className="px-4 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-[13px] font-semibold truncate ${on ? "text-ink" : "text-ink-muted"}`} title={c.name}>
                      {c.name}
                    </p>
                    <span className="shrink-0 text-[11px] text-ink-muted">
                      {c.tests} test{c.tests === 1 ? "" : "s"}
                    </span>
                  </div>
                  <div role="radiogroup" aria-label={`${c.name} access`} className={`${track} grid-cols-2 mt-1.5`}>
                    <button type="button" role="radio" aria-checked={on} disabled={pending} onClick={() => chooseCustom(c.id, true)} className={seg(on)}>
                      Show
                    </button>
                    <button type="button" role="radio" aria-checked={!on} disabled={pending} onClick={() => chooseCustom(c.id, false)} className={seg(!on)}>
                      Hide
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
