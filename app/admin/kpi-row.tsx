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

/** The headline numbers. Clicking one opens the list behind it in a side panel. */
export default function KpiRow({ cards, lists }: { cards: KpiCard[]; lists: Overview["lists"] }) {
  const [open, setOpen] = useState<Key | null>(null);
  const card = cards.find((c) => c.key === open);
  const items: KpiItem[] = open ? lists[open] : [];

  return (
    <>
      {/* One column on phones (under 480px) so labels like "Active in 30 days" stay on one line. */}
      <div className="grid gap-3 grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {cards.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setOpen(c.key)}
            className="group text-left rounded-card border border-line bg-panel px-5 py-4 transition-all hover:border-primary/30 hover:-translate-y-px hover:shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
          >
            <span className="flex items-center justify-between gap-2 text-[13px] text-ink-muted">
              {c.label}
              <span className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity">View →</span>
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
