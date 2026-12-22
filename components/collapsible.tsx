"use client";

import { useState, type ReactNode } from "react";

interface Props {
  /** Left side of the header, after the chevron. */
  title: ReactNode;
  /** Right side of the header (counts, scores). */
  meta?: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  /** Padding / hover classes for the header row. */
  headerClassName?: string;
  children: ReactNode;
}

/**
 * Expand/collapse section with a smooth height + fade transition in both directions.
 * Uses the grid-rows 0fr → 1fr technique so it animates to the content's natural height.
 */
export default function Collapsible({
  title,
  meta,
  defaultOpen = false,
  className = "",
  headerClassName = "",
  children,
}: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-3 text-left cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-primary/30 rounded-control ${headerClassName}`}
      >
        <span className="flex items-center gap-3 min-w-0">
          {/* Right when closed, down when open — same chevron as the rest of the app. */}
          <span aria-hidden className="w-5 h-5 shrink-0 rounded-full border border-line inline-flex items-center justify-center text-ink-muted">
            <svg viewBox="0 0 16 16" className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-0" : "-rotate-90"}`}>
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {title}
        </span>
        {meta}
      </button>

      <div
        className={`grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
