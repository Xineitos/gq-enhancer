"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TopicIcon, type IconName } from "@/components/topic-icon";

export interface PathTab {
  id: string;
  label: string;
  href: string;
  /** Path colour classes for the title and the icon tile */
  text: string;
  badge: string;
  icon: IconName;
  /** One of the student's own paths (started, see lib/paths/current-path.ts, or a custom master path made for them) */
  mine?: boolean;
}

/**
 * The current learning path as the page title. With more than one path, a "Switch path" button beside
 * it opens the list of paths: the student's own paths first ("Your paths"), then the rest.
 */
export default function PathSwitcher({ tabs, activeId }: { tabs: PathTab[]; activeId: string }) {
  const [open, setOpen] = useState(false);
  // Bumped on every open so the pills' pop-in plays again.
  const [opened, setOpened] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const active = tabs.find((t) => t.id === activeId);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    // Escape closes the list and puts focus back on the button that opened it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const title = <h1 className={`min-w-0 text-2xl sm:text-3xl font-bold tracking-tight break-words ${active?.text ?? "text-ink"}`}>{active?.label ?? "Learning Paths"}</h1>;
  if (tabs.length <= 1) return <div className="mb-2">{title}</div>;

  // The student's own paths first, then the others; each list keeps the page's order.
  const groups = [
    { label: "Your paths", tabs: tabs.filter((t) => t.mine) },
    { label: "Other paths", tabs: tabs.filter((t) => !t.mine) },
  ]
    .filter((g) => g.tabs.length > 0)
    // Where each group starts in the pop-in order, so the pills pop one after another across groups.
    .map((g, gi, all) => ({ ...g, start: all.slice(0, gi).reduce((n, x) => n + x.tabs.length, 0) }));
  const count = tabs.length;

  return (
    <div ref={box} className="mb-2 min-w-0">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {title}
        <button
          ref={button}
          type="button"
          onClick={() => {
            if (!open) setOpened((n) => n + 1);
            setOpen((o) => !o);
          }}
          aria-expanded={open}
          aria-controls="path-strip"
          className="group inline-flex items-center gap-1.5 h-9 pl-3.5 pr-2.5 shrink-0 rounded-full border border-line bg-panel text-[13px] font-medium text-ink-muted hover:text-ink hover:border-ink-muted outline-none focus-visible:ring-2 focus-visible:ring-primary/20 transition-colors"
        >
          Switch path
          <svg viewBox="0 0 16 16" className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden>
            <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* The paths pop up just below the title, wrapping onto a new line when they don't fit. */}
      {/* Height eases open/closed (grid rows 0fr → 1fr) so the page below glides instead of jumping; on close
          the pills fade out first (last one first), then the row folds away. */}
      <div
        className={`grid transition-[grid-template-rows] ease-in-out ${open ? "grid-rows-[1fr] duration-300" : "grid-rows-[0fr] duration-500 delay-200"}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <nav id="path-strip" aria-label="Switch learning path" className="pt-3 pb-1 space-y-3 max-w-full">
            {groups.map((g) => (
              <div key={g.label}>
                {/* Labels only when there is something to tell apart. */}
                {groups.length > 1 && (
                  <p className={`${open ? "path-chip" : opened > 0 ? "path-chip-out" : "opacity-0"} mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft`}>{g.label}</p>
                )}
                <ul className="flex flex-wrap items-center gap-2 max-w-full">
                  {g.tabs.map((t, j) => {
                    const i = g.start + j;
                    const current = t.id === activeId;
                    return (
                      <li key={`${t.id}-${opened}`} className="max-w-full min-w-0">
                        <Link
                          href={t.href}
                          onClick={() => setOpen(false)}
                          aria-current={current ? "page" : undefined}
                          className={`${open ? "path-chip" : opened > 0 ? "path-chip-out" : "opacity-0"} inline-flex items-center gap-2 h-10 max-w-full min-w-0 pl-1.5 pr-3.5 rounded-full border text-[13px] font-medium text-ink whitespace-nowrap transition-colors ${
                            current ? "border-primary/50 bg-subtle" : "border-line bg-panel hover:border-primary/40 hover:bg-subtle"
                          }`}
                          style={{ animationDelay: `${open ? i * 30 : (count - 1 - i) * 25}ms` }}
                        >
                          <span className={`w-7 h-7 shrink-0 rounded-full border inline-flex items-center justify-center ${t.badge} ${t.text}`} aria-hidden>
                            <TopicIcon icon={t.icon} className="w-3.5 h-3.5" />
                          </span>
                          {/* A very long custom path name is cut short on a phone; the full name shows on hover. */}
                          <span className="truncate" title={t.label}>{t.label}</span>
                          {current && <span className="shrink-0 text-[11px] font-normal text-ink-soft">Current</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
