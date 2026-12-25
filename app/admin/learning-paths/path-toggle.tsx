"use client";

import { useState, useTransition } from "react";
import { setPathEnabled } from "./actions";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * Global on/off switch for one learning path. Switching it also deletes every per-student setting
 * for the path (`cleared` of them), so it asks first when that would happen or when hiding.
 */
export default function PathToggle({
  pathId,
  label,
  initial,
  students,
  cleared,
}: {
  pathId: string;
  label: string;
  initial: boolean;
  students: number;
  cleared: number;
}) {
  const [enabled, setEnabled] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function toggle() {
    const next = !enabled;
    if (!next || cleared) {
      const what = next ? `Show ${label} to all ${plural(students, "student")}?` : `Hide ${label} from all ${plural(students, "student")}?`;
      const clears = cleared ? ` This also clears ${plural(cleared, "per-student setting")} for it, which can't be undone.` : "";
      if (!window.confirm(what + clears)) return;
    }
    setEnabled(next);
    setError(null);
    start(async () => {
      const res = await setPathEnabled(pathId, next);
      if (!res.ok) {
        setEnabled(!next);
        setError(res.message);
      }
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={`${label} visible to students`}
        onClick={toggle}
        disabled={pending}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors disabled:opacity-60 ${
          enabled ? "bg-success border-success" : "bg-line-input border-line-input"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            enabled ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
      {error && <p className="text-xs text-danger max-w-[240px] text-right">{error}</p>}
    </div>
  );
}
