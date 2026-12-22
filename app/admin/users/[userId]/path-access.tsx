"use client";

import { useState, useTransition } from "react";
import { setAllUserPathAccess, setUserPathAccess } from "@/app/admin/learning-paths/actions";
import { setAllUserCustomPathAccess, setUserCustomPathAccess } from "@/app/admin/custom-master-paths/actions";
import type { PathAccessMode } from "@/lib/paths/access";
import { TopicIcon, type IconName } from "@/components/topic-icon";

interface PathRow {
  id: string;
  label: string;
  text: string;
  /** Path colour classes for the icon badge */
  badge: string;
  icon: IconName;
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

/**
 * Per-student learning path access, styled like the learning-path switcher: "Path access" with a
 * chevron that opens a wrapped row of path pills below it. A coloured pill is visible to the
 * student, a faded dashed one is hidden; click to flip it.
 */
export default function PathAccess({ userId, paths, customPaths = [] }: { userId: string; paths: PathRow[]; customPaths?: CustomPathRow[] }) {
  const [assigned, setAssigned] = useState<Record<string, boolean>>(() => Object.fromEntries(customPaths.map((c) => [c.id, c.assigned])));
  const [modes, setModes] = useState<Record<string, PathAccessMode>>(() => Object.fromEntries(paths.map((p) => [p.id, p.mode])));
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);
  // Bumped on every open so the pills' pop-in plays again.
  const [opened, setOpened] = useState(0);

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
  const shownCustom = customPaths.filter((c) => assigned[c.id]).length;
  const chip = (i: number, count: number) => ({
    className: open ? "path-chip" : opened > 0 ? "path-chip-out" : "opacity-0",
    style: { animationDelay: `${open ? i * 25 : (count - 1 - i) * 20}ms` },
  });
  const bulk = "h-8 px-3 rounded-full text-[12px] text-ink-muted hover:text-ink hover:bg-tint transition-colors disabled:opacity-50 disabled:cursor-wait";

  return (
    <div className="min-w-0">
      <button
        type="button"
        onClick={() => {
          if (!open) setOpened((n) => n + 1);
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-controls="path-access-strip"
        className="group inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 max-w-full text-left rounded-control outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
      >
        <span className="text-[15px] font-semibold text-ink">Path access</span>
        <span className="text-[12px] text-ink-muted">
          {visibleCount} of {paths.length} visible{customPaths.length > 0 && ` · ${shownCustom} custom`}
        </span>
        <span className="w-7 h-7 rounded-full border border-line bg-panel inline-flex items-center justify-center text-ink-muted group-hover:text-ink group-hover:border-ink-muted transition-colors">
          <svg viewBox="0 0 16 16" className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-0" : "-rotate-90"}`} aria-hidden>
            <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      {/* Same open/close as the path switcher: height eases (grid rows 0fr → 1fr), pills pop in one by one. */}
      <div
        className={`grid transition-[grid-template-rows] ease-in-out ${open ? "grid-rows-[1fr] duration-300" : "grid-rows-[0fr] duration-500 delay-200"}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div id="path-access-strip" className="pt-3 pb-1 space-y-3">
            {error && <p className="text-xs text-danger">{error}</p>}
            <div className="flex flex-wrap items-center gap-2">
              {paths.map((p, i) => {
                const visible = visibleOf(p);
                const c = chip(i, paths.length);
                return (
                  <button
                    key={`${p.id}-${opened}`}
                    type="button"
                    disabled={pending}
                    aria-pressed={visible}
                    title={visible ? "Visible — click to hide" : "Hidden — click to show"}
                    onClick={() => choose(p.id, visible ? "hide" : "show")}
                    style={c.style}
                    className={`${c.className} max-w-full inline-flex items-center gap-2 h-10 pl-1.5 pr-3.5 rounded-full border text-[13px] font-medium whitespace-nowrap transition-colors disabled:cursor-wait ${
                      visible ? "border-line bg-panel text-ink hover:border-primary/40" : "border-dashed border-line bg-transparent text-ink-soft hover:text-ink-muted"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 shrink-0 rounded-full border inline-flex items-center justify-center transition-colors ${visible ? `${p.badge} ${p.text}` : "border-line text-ink-soft"}`}
                      aria-hidden
                    >
                      <TopicIcon icon={p.icon} className="w-3.5 h-3.5" />
                    </span>
                    {p.label}
                    <span className={`w-1.5 h-1.5 rounded-full ${visible ? "bg-success" : "bg-line"}`} aria-hidden />
                  </button>
                );
              })}
              <span className="inline-flex items-center gap-0.5 ml-1">
                <button type="button" disabled={pending} onClick={() => chooseAll("show")} className={bulk}>Show all</button>
                <button type="button" disabled={pending} onClick={() => chooseAll("hide")} className={bulk}>Hide all</button>
              </span>
            </div>

            {customPaths.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[12px] font-medium text-ink-muted mr-1">Custom master paths</span>
                {customPaths.map((cp, i) => {
                  const on = assigned[cp.id];
                  const c = chip(paths.length + i, paths.length + customPaths.length);
                  return (
                    <button
                      key={`${cp.id}-${opened}`}
                      type="button"
                      disabled={pending}
                      aria-pressed={on}
                      title={on ? "Assigned — click to hide" : "Hidden — click to assign"}
                      onClick={() => chooseCustom(cp.id, !on)}
                      style={c.style}
                      className={`${c.className} max-w-full inline-flex items-center gap-2 min-h-9 py-1.5 px-3.5 rounded-full border text-[13px] font-medium text-left sm:whitespace-nowrap transition-colors disabled:cursor-wait ${
                        on ? "border-line bg-panel text-ink hover:border-primary/40" : "border-dashed border-line bg-transparent text-ink-soft hover:text-ink-muted"
                      }`}
                    >
                      {/* A long custom path name wraps inside the pill on phones instead of running off the card. */}
                      <span className="min-w-0 [overflow-wrap:anywhere]">{cp.name}</span>
                      <span className="shrink-0 text-[11px] text-ink-soft">{cp.tests} test{cp.tests === 1 ? "" : "s"}</span>
                      <span className={`w-1.5 h-1.5 shrink-0 rounded-full ${on ? "bg-success" : "bg-line"}`} aria-hidden />
                    </button>
                  );
                })}
                <span className="inline-flex items-center gap-0.5 ml-1">
                  <button type="button" disabled={pending} onClick={() => chooseAllCustom(true)} className={bulk}>Show all</button>
                  <button type="button" disabled={pending} onClick={() => chooseAllCustom(false)} className={bulk}>Hide all</button>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
