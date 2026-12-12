"use client";

import { useState, useTransition } from "react";
import { setDarkModeAccess } from "./actions";

/** Admin switch: lets this user see the dark mode toggle in their navbar. */
export default function DarkModeAccess({ userId, initial }: { userId: string; initial: boolean }) {
  const [enabled, setEnabled] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    setError(null);
    start(async () => {
      const res = await setDarkModeAccess(userId, next);
      if (!res.ok) {
        setEnabled(!next);
        setError(res.message ?? "Could not update dark mode access");
      }
    });
  }

  return (
    <div className="bg-panel border border-line rounded-[22px] px-6 py-5 flex items-center justify-between gap-4 flex-wrap">
      <div>
        <p className="text-sm font-bold text-ink">Dark mode access</p>
        <p className="text-xs text-ink-muted mt-0.5">
          When on, this user sees a dark mode toggle in the navbar. Their choice is saved in their browser.
        </p>
        {error && <p className="text-xs text-danger mt-1">{error}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label="Dark mode access"
        onClick={toggle}
        disabled={pending}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors disabled:opacity-60 ${
          enabled ? "bg-primary border-primary" : "bg-line border-line-input"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-panel shadow-segment transition-transform ${
            enabled ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
