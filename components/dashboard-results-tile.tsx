"use client";

import { useState } from "react";

export interface ResultBar {
  key: string;
  title: string;
  /** Path or "Master Test · path" */
  sub: string;
  pct: number;
  master: boolean;
  date: string;
}

const tone = (p: number) => (p === 100 ? "text-perfect" : p >= 80 ? "text-success" : p >= 60 ? "text-warning" : "text-danger");

/** Dashboard tile: recent results as a bar chart, with the hovered (or latest) result spelled out. */
export default function DashboardResultsTile({ bars, className = "" }: { bars: ResultBar[]; className?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const focus = hover ?? bars.length - 1; // latest result unless a bar is hovered
  const shown = bars[focus];

  return (
    <section className={`${className} p-6 flex flex-col`}>
      <h2 className="text-[15px] font-semibold text-ink">Recent results</h2>

      {bars.length === 0 ? (
          <p className="text-[13px] text-ink-muted mt-3">No tests taken yet.</p>
        ) : (
          <>
            <div className="mt-4 flex-1 flex items-end gap-2 sm:gap-3 min-h-[150px]" onMouseLeave={() => setHover(null)}>
              {bars.map((b, i) => (
                <button
                  key={b.key}
                  type="button"
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  className="flex-1 min-w-0 h-full flex flex-col items-center justify-end gap-1.5 outline-none"
                  aria-label={`${b.title}: ${b.pct}%`}
                >
                  <span className={`text-[11px] font-semibold tabular-nums ${tone(b.pct)}`}>{b.pct}%</span>
                  <span
                    className={`w-full max-w-10 rounded-t-[10px] transition-opacity ${b.master ? "bg-primary" : "bg-ink/20"} ${focus === i ? "opacity-100" : "opacity-60"}`}
                    style={{ height: `${Math.max(6, b.pct * 1.1)}px` }}
                  />
                  <span className="text-[10px] text-ink-soft truncate w-full text-center">{b.master ? "Master" : "Topic"}</span>
                </button>
              ))}
            </div>
            {/* The hovered (or latest) result, spelled out */}
            {shown && (
              <div className="mt-4 pt-3 border-t border-line flex items-center justify-between gap-3">
                <span className="min-w-0">
                  <span className="block text-[13px] text-ink break-words sm:truncate" title={shown.title}>{shown.title}</span>
                  <span className="block text-[11px] text-ink-muted break-words sm:truncate" title={`${shown.sub} · ${shown.date}`}>
                    {shown.sub} · {shown.date}
                  </span>
                </span>
                <span className={`shrink-0 text-[16px] font-bold tabular-nums ${tone(shown.pct)}`}>{shown.pct}%</span>
              </div>
            )}
          </>
        )}
    </section>
  );
}
