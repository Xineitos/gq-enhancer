"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setAllPathsEnabled } from "./actions";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * Show all / Hide all for every learning path and every student at once. This deletes every
 * per-student setting too, so it asks first and says exactly what will change (counts from the page).
 */
export default function BulkToggle({ paths, students, cleared }: { paths: number; students: number; cleared: number }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const run = (enabled: boolean) => {
    const what = enabled ? `Show all ${plural(paths, "path")} to all ${plural(students, "student")}?` : `Hide all ${plural(paths, "path")} from all ${plural(students, "student")}?`;
    const clears = cleared ? ` This also clears ${plural(cleared, "per-student setting")}, which can't be undone.` : "";
    if (!window.confirm(what + clears)) return;
    setError(null);
    start(async () => {
      const res = await setAllPathsEnabled(enabled);
      if (!res.ok) return setError(res.message);
      router.refresh();
    });
  };

  const btn =
    "h-8 px-3.5 rounded-control text-[13px] font-medium text-ink-muted hover:text-ink hover:bg-panel transition-colors disabled:opacity-50 disabled:cursor-wait";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="inline-flex p-1 rounded-track bg-tint">
        <button type="button" disabled={pending} onClick={() => run(true)} className={btn}>Show all</button>
        <button type="button" disabled={pending} onClick={() => run(false)} className={btn}>Hide all</button>
      </div>
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  );
}
