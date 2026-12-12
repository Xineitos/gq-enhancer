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

/** Per-student learning path access: follow the global setting, or always show / hide a path. */
export default function PathAccess({ userId, paths, customPaths = [] }: { userId: string; paths: PathRow[]; customPaths?: CustomPathRow[] }) {
  const [assigned, setAssigned] = useState<Record<string, boolean>>(() => Object.fromEntries(customPaths.map((c) => [c.id, c.assigned])));
  const [modes, setModes] = useState<Record<string, PathAccessMode>>(() => Object.fromEntries(paths.map((p) => [p.id, p.mode])));
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);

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

  const visibleOf = (p: PathRow) => modes[p.id] === "show" || (modes[p.id] === "default" && p.globalEnabled);
  const visibleCount = paths.filter(visibleOf).length;
  const bulkBtn =
    "h-7 text-[12px] rounded-control text-ink-muted hover:text-ink hover:bg-panel transition-colors disabled:opacity-50 disabled:cursor-wait";

  return (
    <section className="bg-panel border border-line rounded-card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-2 px-4 py-3 text-left hover:bg-subtle transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/20 ${open ? "border-b border-line" : ""}`}
      >
        <span className="text-sm font-bold text-ink">Path access</span>
        <span className="flex items-center gap-2 text-[11px] text-ink-muted">
          {visibleCount} of {paths.length} visible
          <Chevron open={open} />
        </span>
      </button>

      {open && (
        <>
          <div className="px-4 pt-2.5 pb-3 border-b border-line">
            {error && <p className="text-xs text-danger mb-1.5">{error}</p>}
            <div className="grid grid-cols-2 gap-0.5 bg-tint rounded-track p-0.5">
              <button type="button" disabled={pending} onClick={() => chooseAll("show")} className={bulkBtn}>Show all</button>
              <button type="button" disabled={pending} onClick={() => chooseAll("hide")} className={bulkBtn}>Hide all</button>
            </div>
          </div>

          <ul className="divide-y divide-line">
            {paths.map((p) => {
              const visible = visibleOf(p);
              return (
                <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-2">
                  <span className={`text-[13px] font-semibold truncate ${visible ? p.text : "text-ink-muted"}`} title={p.label}>
                    {p.label}
                  </span>
                  <Switch
                    on={visible}
                    disabled={pending}
                    label={`${p.label}: ${visible ? "visible" : "hidden"}`}
                    onChange={() => choose(p.id, visible ? "hide" : "show")}
                  />
                </li>
              );
            })}
          </ul>

          {customPaths.length > 0 && (
            <>
              <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-y border-line bg-subtle">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">Custom master paths</span>
                <span className="flex items-center gap-1 text-[11px]">
                  <button type="button" disabled={pending} onClick={() => chooseAllCustom(true)} className="text-ink-muted hover:text-ink disabled:opacity-50">Show all</button>
                  <span className="text-ink-soft">·</span>
                  <button type="button" disabled={pending} onClick={() => chooseAllCustom(false)} className="text-ink-muted hover:text-ink disabled:opacity-50">Hide all</button>
                </span>
              </div>
              <ul className="divide-y divide-line">
                {customPaths.map((c) => {
                  const on = assigned[c.id];
                  return (
                    <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-2">
                      <span className="min-w-0">
                        <span className={`block text-[13px] font-semibold truncate ${on ? "text-ink" : "text-ink-muted"}`} title={c.name}>{c.name}</span>
                        <span className="block text-[11px] text-ink-soft">{c.tests} test{c.tests === 1 ? "" : "s"}</span>
                      </span>
                      <Switch on={on} disabled={pending} label={`${c.name}: ${on ? "visible" : "hidden"}`} onChange={() => chooseCustom(c.id, !on)} />
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </>
      )}
    </section>
  );
}

/** Small on/off switch: on = visible to this student. */
function Switch({ on, disabled, label, onChange }: { on: boolean; disabled: boolean; label: string; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      title={on ? "Visible — click to hide" : "Hidden — click to show"}
      disabled={disabled}
      onClick={onChange}
      className={`relative shrink-0 w-9 h-5 rounded-full transition-colors disabled:cursor-wait outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
        on ? "bg-success" : "bg-tint border border-line"
      }`}
    >
      <span
        className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-panel shadow-sm transition-[left] duration-200 ${on ? "left-[18px]" : "left-0.5"}`}
        aria-hidden
      />
    </button>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`w-3 h-3 shrink-0 transition-transform ${open ? "" : "-rotate-90"}`} aria-hidden>
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
