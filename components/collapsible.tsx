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
          <span
            aria-hidden
            className={`text-ink-soft text-xs transition-transform duration-300 ease-in-out ${open ? "rotate-90" : ""}`}
          >
            ▶
          </span>
          {title}
        </span>
        {meta}
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
