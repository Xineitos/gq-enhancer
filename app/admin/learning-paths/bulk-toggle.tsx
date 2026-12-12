"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setAllPathsEnabled } from "./actions";

/** Show all / Hide all for every learning path and every student at once (clears per-student settings). */
export default function BulkToggle() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const run = (enabled: boolean) => {
    setError(null);
    start(async () => {
      const res = await setAllPathsEnabled(enabled);
      if (!res.ok) return setError(res.message);
      router.refresh();
    });
  };

  const btn =
    "px-3 py-1.5 text-xs rounded-control border border-line bg-panel text-ink-muted hover:text-ink hover:border-primary/40 transition-colors disabled:opacity-50 disabled:cursor-wait";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs text-ink-muted mr-1">All learning paths:</span>
      <button type="button" disabled={pending} onClick={() => run(true)} className={btn}>Show all</button>
      <button type="button" disabled={pending} onClick={() => run(false)} className={btn}>Hide all</button>
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  );
}
