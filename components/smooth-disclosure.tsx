"use client";

import { useState, type ReactNode } from "react";

/**
 * A dropdown section that opens and closes smoothly (height + fade, grid-rows 0fr → 1fr), with a
 * chevron on the right that points right when closed and down when open.
 */
export default function SmoothDisclosure({
  summary,
  defaultOpen = false,
  className = "",
  summaryClassName = "",
  inlineChevron = false,
  children,
}: {
  /** Header content, left of the chevron. */
  summary: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  /** Padding / hover classes for the header row. */
  summaryClassName?: string;
  /** Put the chevron right after the header text instead of at the far right. */
  inlineChevron?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`${inlineChevron ? "inline-flex max-w-full" : "w-full flex"} items-center gap-3 text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-inset ${summaryClassName}`}
      >
        <span className={inlineChevron ? "min-w-0" : "min-w-0 flex-1"}>{summary}</span>
        <svg
          viewBox="0 0 16 16"
          className={`w-4 h-4 shrink-0 text-ink-muted transition-transform duration-300 ease-out ${open ? "rotate-0" : "-rotate-90"}`}
          aria-hidden
        >
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        className={`grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows,opacity] duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        inert={!open}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
