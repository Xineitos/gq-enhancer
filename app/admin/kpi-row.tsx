"use client";

import { useState } from "react";
import type { KpiItem, Overview } from "@/lib/admin/overview";
import Drawer, { PersonRow } from "./drawer";

type Key = keyof Overview["lists"];
export interface KpiCard {
  key: Key;
  label: string;
  value: string | number;
  note: string;
  tone?: "up";
  listTitle: string;
}

function when(side: string) {
  const joined = side.startsWith("joined:");
  const iso = joined ? side.slice(7) : side;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return side;
  const days = Math.floor((Date.now() - t) / 86_400_000);
  const rel = days <= 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`;
  return joined ? `joined ${rel}` : rel;
}

/**
 * Grid spans for the five cards: the last spans the row in two columns; on the 6-column grid the
 * first three take 2 each and the last two take 3 each; five across from 2xl.
 */
function span(i: number, n: number) {
  const two = n % 2 === 1 && i === n - 1 ? "min-[480px]:col-span-2" : "";
  const six = n === 5 && i >= 3 ? "lg:col-span-3" : "lg:col-span-2";
  return `${two} ${six} 2xl:col-span-1`;
}

/** The headline numbers. Clicking one opens the list behind it in a side panel. */
export default function KpiRow({ cards, lists }: { cards: KpiCard[]; lists: Overview["lists"] }) {
  const [open, setOpen] = useState<Key | null>(null);
  const card = cards.find((c) => c.key === open);
  const items: KpiItem[] = open ? lists[open] : [];

  return (
    <>
      {/* One column on phones (under 480px) so labels like "Active in 30 days" stay on one line.
          No empty slots at any width: 2+2+1 (the last card spans the row), then 3+2 on a 6-column
          grid, then five across. */}
      <div className="grid gap-3 grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-6 2xl:grid-cols-5">
        {cards.map((c, i) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setOpen(c.key)}
            className={`group min-w-0 text-left rounded-card border border-line bg-panel px-5 py-4 transition-all hover:border-primary/30 hover:-translate-y-px hover:shadow-sm outline-none focus-visible:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/40 ${span(i, cards.length)}`}
          >
            <span className="flex items-center justify-between gap-2 text-[13px] text-ink-muted">
              {c.label}
              {/* Always shown (muted), darker on hover or focus, so it's clear the card opens a list. */}
              <span className="shrink-0 inline-flex items-center gap-0.5 text-[12px] font-medium text-ink-muted transition-colors group-hover:text-ink group-focus-visible:text-ink">
                View
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              </span>
            </span>
            <span className="mt-2 block text-[32px] leading-none font-bold tracking-tight text-ink tabular-nums">{c.value}</span>
            <span className={`mt-2.5 block text-[12.5px] ${c.tone === "up" ? "text-success" : "text-ink-muted"}`}>{c.note}</span>
          </button>
        ))}
      </div>

      {card && (
        <Drawer title={card.label} sub={`${card.listTitle} · ${items.length}`} onClose={() => setOpen(null)}>
          {items.length ? (
            <ul className="divide-y divide-line">
              {items.map((it, i) => (
                <li key={i}>
                  <PersonRow href={it.href} name={it.title} sub={it.sub} pct={it.pct} side={it.side ? when(it.side) : undefined} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-10 text-center text-sm text-ink-muted">Nothing here for this range.</p>
          )}
        </Drawer>
      )}
    </>
  );
}
