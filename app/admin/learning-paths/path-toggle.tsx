"use client";

import { useState, useTransition } from "react";
import { setPathEnabled } from "./actions";

/** Global on/off switch for one learning path. */
export default function PathToggle({ pathId, label, initial }: { pathId: string; label: string; initial: boolean }) {
  const [enabled, setEnabled] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function toggle() {
    const next = !enabled;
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
