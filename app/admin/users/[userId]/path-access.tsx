"use client";

import { useState, useTransition } from "react";
import { setUserPathAccess } from "@/app/admin/learning-paths/actions";
import type { PathAccessMode } from "@/lib/paths/access";

interface PathRow {
  id: string;
  label: string;
  text: string;
  /** Global setting for the path */
  globalEnabled: boolean;
  mode: PathAccessMode;
}

const MODES: { mode: PathAccessMode; label: string }[] = [
  { mode: "default", label: "Default" },
  { mode: "show", label: "Show" },
  { mode: "hide", label: "Hide" },
];

/** Per-student learning path access: follow the global setting, or always show / hide a path. */
export default function PathAccess({ userId, paths }: { userId: string; paths: PathRow[] }) {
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

  return (
    <section className="bg-panel border border-line rounded-card">
      <div className="px-5 py-4 border-b border-line">
        <p className="text-sm font-bold text-ink">Learning path access</p>
        <p className="text-xs text-ink-muted mt-0.5">
          Default follows the global setting in Admin · Learning paths. Show or Hide applies to this student only, with the path&apos;s lessons and tests.
        </p>
        {error && <p className="text-xs text-danger mt-1">{error}</p>}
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
    </section>
  );
}
