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

  const bulk = "px-2.5 py-1 text-xs rounded-control border border-line text-ink-muted hover:text-ink hover:border-primary/40 transition-colors disabled:opacity-50 disabled:cursor-wait";

  const segment = (selected: boolean) =>
    `px-3 py-1 text-xs rounded-control transition-colors disabled:cursor-wait ${
      selected ? "bg-panel text-primary font-semibold border border-line shadow-segment" : "text-ink-muted hover:text-ink border border-transparent"
    }`;

  return (
    <section className="bg-panel border border-line rounded-card">
      <div className="px-5 py-4 border-b border-line">
        <p className="text-sm font-bold text-ink">Learning path access</p>
        <p className="text-xs text-ink-muted mt-0.5">
          Default follows the global setting in Admin · Learning paths. Show or Hide applies to this student only, with the path&apos;s lessons and tests.
        </p>
        {error && <p className="text-xs text-danger mt-1">{error}</p>}
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <span className="text-xs text-ink-muted mr-1">All learning paths:</span>
          <button type="button" disabled={pending} onClick={() => chooseAll("default")} className={bulk}>Default all</button>
          <button type="button" disabled={pending} onClick={() => chooseAll("show")} className={bulk}>Show all</button>
          <button type="button" disabled={pending} onClick={() => chooseAll("hide")} className={bulk}>Hide all</button>
        </div>
      </div>
      <div className="divide-y divide-line">
        {paths.map((p) => {
          const mode = modes[p.id];
          const visible = mode === "show" || (mode === "default" && p.globalEnabled);
          return (
            <div key={p.id} className="flex items-center justify-between gap-4 px-5 py-3 flex-wrap">
              <div className="min-w-0">
                <p className={`text-sm font-semibold ${p.text}`}>{p.label}</p>
                <p className="text-xs text-ink-muted">
                  {visible ? "Visible" : "Hidden"}
                  {mode === "default" && ` · global setting is ${p.globalEnabled ? "on" : "off"}`}
                </p>
              </div>
              <div role="radiogroup" aria-label={`${p.label} access`} className="inline-flex bg-tint rounded-track p-1 gap-1">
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
                      className={`px-3 py-1 text-xs rounded-control transition-colors disabled:cursor-wait ${
                        selected
                          ? "bg-panel text-primary font-semibold border border-line shadow-segment"
                          : "text-ink-muted hover:text-ink border border-transparent"
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      {customPaths.length > 0 && (
        <>
          <div className="px-5 py-3 border-y border-line bg-subtle">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Custom master paths</p>
            <p className="text-xs text-ink-muted mt-0.5">Only students you assign see these. Show assigns the path to this student, Hide removes it.</p>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <button type="button" disabled={pending} onClick={() => chooseAllCustom(true)} className={bulk}>Show all</button>
              <button type="button" disabled={pending} onClick={() => chooseAllCustom(false)} className={bulk}>Hide all</button>
            </div>
          </div>
          <div className="divide-y divide-line">
            {customPaths.map((c) => {
              const on = assigned[c.id];
              return (
                <div key={c.id} className="flex items-center justify-between gap-4 px-5 py-3 flex-wrap">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{c.name}</p>
                    <p className="text-xs text-ink-muted">
                      {on ? "Visible" : "Hidden"} · {c.tests} master test{c.tests === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div role="radiogroup" aria-label={`${c.name} access`} className="inline-flex bg-tint rounded-track p-1 gap-1">
                    <button type="button" role="radio" aria-checked={on} disabled={pending} onClick={() => chooseCustom(c.id, true)} className={segment(on)}>
                      Show
                    </button>
                    <button type="button" role="radio" aria-checked={!on} disabled={pending} onClick={() => chooseCustom(c.id, false)} className={segment(!on)}>
                      Hide
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
