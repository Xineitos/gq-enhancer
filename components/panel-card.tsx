"use client";

import { useState, type ReactNode } from "react";

/**
 * A rounded panel whose header folds the body away (smooth height + fade). The chevron points
 * right when closed and down when open. Used for the profile's sections below the analytics.
 */
export default function PanelCard({
  title,
  count,
  aside,
  sub,
  defaultOpen = true,
  id,
  children,
}: {
  title: ReactNode;
  /** Shown after the title as "· n" */
  count?: number;
  /** Right side of the header (legend, counts) — hidden while folded */
  aside?: ReactNode;
  /** Small line under the title */
  sub?: ReactNode;
  defaultOpen?: boolean;
  /** Anchor so other pages can link straight to this panel (e.g. /profile#to-review). */
  id?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  // Bumped on every open so the tiles inside pop in again (the body re-mounts with a new key).
  const [opened, setOpened] = useState(0);
  return (
    <section id={id} className="scroll-mt-24 tile-pop rounded-[22px] border border-line bg-panel p-4 sm:p-6" style={{ animationDelay: "480ms" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            if (!open) setOpened((n) => n + 1);
            setOpen((o) => !o);
          }}
          aria-expanded={open}
          className="group inline-flex items-center gap-2.5 text-left rounded-control outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
        >
          <span className="w-6 h-6 shrink-0 rounded-full border border-line inline-flex items-center justify-center text-ink-muted group-hover:text-ink group-hover:border-ink-muted transition-colors">
            <svg viewBox="0 0 16 16" className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-0" : "-rotate-90"}`} aria-hidden>
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[15px] font-semibold text-ink">
            {title}
            {count !== undefined && count > 0 && <span className="text-ink-soft font-normal text-[13px]"> · {count}</span>}
          </span>
        </button>
        {aside && <div className={`min-w-0 max-w-full transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}>{aside}</div>}
      </div>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          {sub && <p className="mt-1 text-[12px] text-ink-muted">{sub}</p>}
          <div key={opened} className="pt-4">{children}</div>
        </div>
      </div>
    </section>
  );
}
