"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * A panel that slides in from the right with the details behind something on the dashboard, so the
 * dashboard itself never jumps around. Esc, the ✕ or a click outside closes it.
 */
export default function Drawer({ title, sub, onClose, children }: { title: string; sub?: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/25 drawer-fade" onClick={onClose} />
      <aside className="absolute top-0 right-0 bottom-0 w-full max-w-[560px] bg-panel border-l border-line shadow-2xl flex flex-col drawer-in">
        <header className="flex items-start gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-line">
          <div className="min-w-0 flex-1">
            <h2 className="text-[17px] font-semibold tracking-tight text-ink [overflow-wrap:anywhere]">{title}</h2>
            {sub && <p className="mt-0.5 text-[13px] text-ink-muted">{sub}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 shrink-0 rounded-full border border-line inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
          >
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden>
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-6 py-3">{children}</div>
      </aside>
    </div>,
    document.body
  );
}

/** Initials in a circle, so lists of people are quick to scan. */
export function Avatar({ name }: { name: string }) {
  const ini = name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className="w-8 h-8 shrink-0 rounded-full bg-tint text-ink text-[11.5px] font-semibold inline-flex items-center justify-center" aria-hidden>
      {ini || "?"}
    </span>
  );
}

export const scoreTone = (p: number) => (p === 100 ? "bg-perfect-tint text-perfect" : p >= 80 ? "bg-success-tint text-success" : p >= 60 ? "bg-warning-tint text-warning" : "bg-danger-tint text-danger");

export function ScorePill({ pct }: { pct: number }) {
  return <span className={`shrink-0 h-6 min-w-[46px] px-2 rounded-full text-[12px] font-semibold inline-flex items-center justify-center tabular-nums ${scoreTone(pct)}`}>{pct}%</span>;
}

/**
 * One row in a drawer or dashboard list: avatar, two lines of text, an optional score and side note.
 * On phones the name and line under it wrap instead of being cut off; from sm up they truncate
 * (hover shows the full text).
 */
/** wrap: let the line under the name wrap on every screen instead of truncating (Recent activity). */
export function PersonRow({ href, name, sub, pct, side, badge, wrap = false }: { href: string; name: string; sub: string; pct?: number | null; side?: string; badge?: { text: string; tone: string }; wrap?: boolean }) {
  return (
    <Link href={href} className="flex items-center gap-3 py-2.5 -mx-2 px-2 rounded-control hover:bg-subtle transition-colors">
      <Avatar name={name} />
      <span className="min-w-0 flex-1">
        <span className="block text-[13.5px] font-medium text-ink [overflow-wrap:anywhere] sm:truncate" title={name}>{name}</span>
        <span className={`block text-[12.5px] text-ink-muted [overflow-wrap:anywhere] ${wrap ? "" : "sm:truncate"}`} title={sub}>{sub}</span>
      </span>
      {badge && <span className={`shrink-0 h-6 px-2.5 rounded-full text-[12px] font-semibold inline-flex items-center ${badge.tone}`}>{badge.text}</span>}
      {pct != null && <ScorePill pct={pct} />}
      {side && <span className="shrink-0 w-16 sm:w-[84px] text-right text-[12px] text-ink-soft">{side}</span>}
    </Link>
  );
}
