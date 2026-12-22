"use client";

import { useEffect, useState } from "react";

/**
 * Live search for the Tests page: filters the master test tiles as you type. Tiles carry
 * data-search (test name, path, topics); path sections carry data-search-group and are hidden when
 * none of their tiles match. Works on the server-rendered page, so the page itself stays a server
 * component.
 */
export default function MasterTestSearch({ rootId }: { rootId: string }) {
  const [q, setQ] = useState("");
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    root.querySelectorAll<HTMLElement>("[data-search-group]").forEach((group) => {
      let groupHits = 0;
      group.querySelectorAll<HTMLElement>("[data-search]").forEach((tile) => {
        const hay = tile.dataset.search ?? "";
        const hit = terms.every((t) => hay.includes(t));
        tile.hidden = !hit;
        if (hit) groupHits++;
      });
      group.hidden = terms.length > 0 && groupHits === 0;
      count += groupHits;
    });
    // Reported back to the page only through this small counter (no other state is touched).
    const id = requestAnimationFrame(() => setShown(terms.length ? count : null));
    return () => cancelAnimationFrame(id);
  }, [q, rootId]);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 w-full sm:w-auto">
      {shown !== null && (
        <span className="text-[12px] text-ink-muted whitespace-nowrap" aria-live="polite">
          {shown === 0 ? "No master tests match" : `${shown} match${shown === 1 ? "" : "es"}`}
        </span>
      )}
      <label className="relative block w-full sm:w-auto">
        <span className="sr-only">Search master tests</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-soft" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search master tests"
          className="h-10 w-full sm:w-64 pl-9 pr-3.5 rounded-full border border-line bg-panel text-[13px] text-ink placeholder:text-ink-soft focus:outline-none focus:border-primary"
        />
      </label>
    </div>
  );
}
