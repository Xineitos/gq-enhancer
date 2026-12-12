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

  return (
    <div ref={box} className="relative mb-2 inline-block">
      <h1>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="menu"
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

      <div
        role="menu"
        className={`absolute left-0 top-full mt-2 z-40 w-80 max-h-[70vh] overflow-y-auto rounded-card border border-line bg-panel shadow-lg p-1.5 origin-top-left transition-[opacity,transform] duration-150 ${
          open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        }`}
        inert={!open}
      >
        <p className="px-3 pt-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Your learning paths</p>
        {tabs.map((t) => {
          const on = t.id === activeId;
          return (
            <Link
              key={t.id}
              href={t.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              aria-current={on ? "page" : undefined}
              className={`flex items-center gap-3 rounded-control px-2.5 py-2 text-[14px] transition-colors ${on ? "bg-tint" : "hover:bg-subtle"}`}
            >
              <span className={`w-8 h-8 shrink-0 rounded-control border inline-flex items-center justify-center ${t.badge} ${t.text}`} aria-hidden>
                <TopicIcon icon={t.icon} className="w-4 h-4" />
              </span>
              <span className={`flex-1 truncate ${on ? "font-semibold text-ink" : "text-ink"}`}>{t.label}</span>
              {on && (
                <svg viewBox="0 0 16 16" className="w-4 h-4 text-ink" aria-hidden>
                  <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
