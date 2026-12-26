"use client";

import { useCallback, useMemo, useState } from "react";
import PanelCard from "@/components/panel-card";
import AttemptModal from "@/components/attempt-modal";

export interface HistoryRow {
  key: string;
  /** Result row id (topic_test_results / master_test_results) — opens the answers pop-up */
  id: string;
  kind: "Topic" | "Master";
  title: string;
  /** Path label (or subject) the test belongs to */
  sub: string;
  score: number;
  total: number;
  /** ISO date */
  at: string;
}

const PAGE = 20;
const tone = (p: number) => (p === 100 ? "text-perfect" : p >= 80 ? "text-success" : p >= 60 ? "text-warning" : "text-danger");

/** Every test the student has taken, newest first: search, filter by type, and load 20 at a time. */
export default function TestHistory({ rows }: { rows: HistoryRow[] }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"all" | "Topic" | "Master">("all");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<HistoryRow | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => (kind === "all" || r.kind === kind) && (!needle || `${r.title} ${r.sub}`.toLowerCase().includes(needle)));
  }, [rows, q, kind]);
  const visible = filtered.slice(0, shown);

  return (
    <PanelCard
      title="Test history"
      count={rows.length}
      sub="Every test you've taken, newest first. Click one to see your answers."
      aside={
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder="Search tests"
            aria-label="Search tests"
            className="h-9 w-full sm:w-56 px-3.5 rounded-full border border-line bg-panel text-[13px] text-ink placeholder:text-ink-soft focus:outline-none focus:border-primary"
          />
          <div className="inline-flex rounded-full bg-tint p-0.5 text-[12px]" role="tablist" aria-label="Test type">
            {(["all", "Topic", "Master"] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={kind === k}
                onClick={() => {
                  setKind(k);
                  setShown(PAGE);
                }}
                className={`h-8 px-3.5 rounded-full transition-colors ${kind === k ? "bg-panel text-ink font-semibold shadow-sm" : "text-ink-muted hover:text-ink"}`}
              >
                {k === "all" ? "All" : k}
              </button>
            ))}
          </div>
        </div>
      }
    >
      {filtered.length === 0 ? (
        <p className="text-[13px] text-ink-muted">{rows.length === 0 ? "No tests taken yet." : "No tests match."}</p>
      ) : (
        <>
          <div className="hidden md:grid grid-cols-[minmax(0,1fr)_200px_110px_120px] gap-4 px-3 pb-2 text-[11px] text-ink-soft border-b border-line">
            <span>Test</span>
            <span>Path</span>
            <span className="text-right">Score</span>
            <span className="text-right">Date</span>
          </div>
          <ul>
            {visible.map((r) => {
              const p = Math.round((r.score / Math.max(1, r.total)) * 100);
              return (
                <li key={r.key} className="border-b border-line last:border-0">
                  <button
                    type="button"
                    onClick={() => setOpen(r)}
                    title="See your answers"
                    className="w-full text-left grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_200px_110px_120px] gap-3 md:gap-4 items-center px-3 py-2.5 rounded-control hover:bg-subtle transition-colors"
                  >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-7 h-7 shrink-0 rounded-[8px] inline-flex items-center justify-center text-[10px] font-semibold ${
                        r.kind === "Master" ? "bg-primary text-on-solid" : "bg-tint text-ink-muted"
                      }`}
                      title={`${r.kind} test`}
                    >
                      {r.kind === "Master" ? "M" : "T"}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] text-ink break-words md:truncate" title={r.title}>{r.title}</span>
                      {/* Phones and small tablets hide the Path and Date columns, so they show under the title instead. */}
                      <span className="block md:hidden text-[11px] text-ink-muted break-words">
                        {r.sub} · {new Date(r.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </span>
                  </span>
                  <span className="hidden md:block text-[12px] text-ink-muted truncate" title={r.sub}>{r.sub}</span>
                  <span className={`text-right text-[13px] font-semibold tabular-nums ${tone(p)}`}>
                    {p}% <span className="block md:inline font-normal text-ink-soft">({r.score}/{r.total})</span>
                  </span>
                  <span className="hidden md:block text-right text-[12px] text-ink-soft">
                    {new Date(r.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-ink-muted">
            <span>
              Showing {visible.length} of {filtered.length}
            </span>
            {visible.length < filtered.length && (
              <button
                type="button"
                onClick={() => setShown((n) => n + PAGE)}
                className="h-8 px-4 rounded-full border border-line text-ink hover:bg-subtle transition-colors"
              >
                Show {Math.min(PAGE, filtered.length - visible.length)} more
              </button>
            )}
          </div>
        </>
      )}
      {open && <AttemptModal attempt={open} onClose={close} />}
    </PanelCard>
  );
}
