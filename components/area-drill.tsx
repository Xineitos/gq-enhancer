"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export interface DrillArea {
  key: string;
  name: string;
  /** Area colour class for the name */
  text: string;
  /** Small line under the name, e.g. "2 / 5 attempted" */
  meta: string;
  /** 0–100 fill for the tile's bar (progress or score), or null for no bar */
  bar: number | null;
  /** The area's topic tiles, shown below the area tiles when this area is picked */
  content: ReactNode;
}

/**
 * A path's skill areas as tiles; clicking one opens that area's topic tiles underneath (click it
 * again to close). Used on the admin student page.
 */
export default function AreaDrill({ areas, defaultKey = null }: { areas: DrillArea[]; defaultKey?: string | null }) {
  const [picked, setPicked] = useState<string | null>(defaultKey);
  // The area whose topics are in the panel. It stays set while the panel closes, so the topics
  // fold away with it instead of vanishing first.
  const [shown, setShown] = useState<string | null>(defaultKey);
  const current = areas.find((a) => a.key === shown);
  const open = picked !== null;

  // The panel animates its real height: measured from the content, so switching between areas of
  // different sizes glides instead of jumping.
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pick = (key: string) => {
    if (picked === key) {
      setPicked(null);
      return;
    }
    setPicked(key);
    setShown(key);
  };

  return (
    <div className="pt-2 pb-3">
      <div className="pop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-2">
        {areas.map((a) => {
          const on = a.key === picked;
          return (
            <button
              key={a.key}
              type="button"
              aria-expanded={on}
              onClick={() => pick(a.key)}
              className={`text-left rounded-[14px] border px-3.5 pt-2.5 pb-3 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${
                on ? "border-primary/40 bg-tint" : "border-line bg-panel hover:border-ink-muted/40"
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className={`min-w-0 break-words text-[12px] font-semibold uppercase tracking-wider leading-snug ${a.text}`}>{a.name}</span>
                <svg viewBox="0 0 16 16" className={`w-3.5 h-3.5 shrink-0 text-ink-muted transition-transform duration-200 ${on ? "rotate-0" : "-rotate-90"}`} aria-hidden>
                  <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="mt-0.5 block text-[11px] text-ink-muted">{a.meta}</span>
              {a.bar !== null && (
                <span className="mt-2 block h-1 rounded-full bg-tint overflow-hidden">
                  <span className="block h-full bg-primary" style={{ width: `${Math.max(a.bar, a.bar > 0 ? 4 : 0)}%` }} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* The picked area's topics: height eases to the content's size; a newly picked area fades in. */}
      <div
        className="overflow-hidden transition-[height,opacity] duration-300 ease-in-out"
        style={{ height: open ? height : 0, opacity: open ? 1 : 0 }}
        inert={!open}
      >
        <div ref={inner}>
          {current && (
            <div key={current.key} className="pt-3">
              <p className={`mb-2 text-[12px] font-semibold uppercase tracking-wider ${current.text}`}>{current.name}</p>
              {current.content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
