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
}

/**
 * The current learning path as the page title. With more than one path, a chevron beside it opens a
 * menu of the student's other paths.
 */
export default function PathSwitcher({ tabs, activeId }: { tabs: PathTab[]; activeId: string }) {
  const [open, setOpen] = useState(false);
  // Bumped on every open so the pills' pop-in plays again.
  const [opened, setOpened] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const active = tabs.find((t) => t.id === activeId);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const title = <span className={`text-3xl font-bold tracking-tight ${active?.text ?? "text-ink"}`}>{active?.label ?? "Learning Paths"}</span>;
  if (tabs.length <= 1) return <h1 className="mb-2">{title}</h1>;

  const others = tabs.filter((t) => t.id !== activeId);
  return (
    <div ref={box} className="mb-2 min-w-0">
      <h1>
        <button
          type="button"
          onClick={() => {
            if (!open) setOpened((n) => n + 1);
            setOpen((o) => !o);
          }}
          aria-expanded={open}
          aria-controls="path-strip"
          className="group inline-flex items-center gap-2.5 text-left rounded-control outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
        >
          {title}
          <span className="w-8 h-8 rounded-full border border-line bg-panel inline-flex items-center justify-center text-ink-muted group-hover:text-ink group-hover:border-ink-muted transition-colors">
            <svg viewBox="0 0 16 16" className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-0" : "-rotate-90"}`} aria-hidden>
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </h1>

      {/* The other paths pop up just below the title, wrapping onto a new line when they don't fit. */}
      {/* Height eases open/closed (grid rows 0fr → 1fr) so the page below glides instead of jumping; on close
          the pills fade out first (last one first), then the row folds away. */}
      <div
        className={`grid transition-[grid-template-rows] ease-in-out ${open ? "grid-rows-[1fr] duration-300" : "grid-rows-[0fr] duration-500 delay-200"}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <nav id="path-strip" aria-label="Switch learning path" className="pt-3 pb-1 flex flex-wrap items-center gap-2 max-w-full">
            {others.map((t, i) => (
              <Link
                key={`${t.id}-${opened}`}
                href={t.href}
                onClick={() => setOpen(false)}
                className={`${open ? "path-chip" : opened > 0 ? "path-chip-out" : "opacity-0"} inline-flex items-center gap-2 h-10 max-w-full pl-1.5 pr-3.5 rounded-full border border-line bg-panel text-[13px] font-medium text-ink whitespace-nowrap hover:border-primary/40 hover:bg-subtle transition-colors`}
                style={{ animationDelay: `${open ? i * 30 : (others.length - 1 - i) * 25}ms` }}
              >
                <span className={`w-7 h-7 rounded-full border inline-flex items-center justify-center ${t.badge} ${t.text}`} aria-hidden>
                  <TopicIcon icon={t.icon} className="w-3.5 h-3.5" />
                </span>
                {t.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
