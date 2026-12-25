"use client";

import { useEffect, useRef, useState } from "react";
import type { Activity } from "@/lib/admin/overview";
import Drawer, { PersonRow } from "./drawer";

type Day = { day: string; tests: number; avg: number | null; items: Activity[] };

const fmtDay = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const fmtShort = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

/**
 * One daily chart with its numbers on the left and dates along the bottom: bars for "tests taken",
 * or a line for "average score" (80% dashed). Hovering a day shows its numbers; clicking it picks it.
 */
function DailyChart({ daily, kind, picked, onPick }: { daily: Day[]; kind: "tests" | "score"; picked: number | null; onPick: (i: number) => void }) {
  const [hover, setHover] = useState<number | null>(null);
  // The drawing is 760 wide and scales to fit. When the card is narrower (phones, tablets) it's
  // redrawn at the card's own width instead, so the numbers and dates stay full size and readable
  // rather than shrinking with the picture.
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(760);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.max(260, Math.min(760, Math.round(el.clientWidth)))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const H = 170, L = 40, R = 8, T = 10, B = 26;
  const innerW = W - L - R, innerH = H - T - B;
  const top = kind === "score" ? 100 : Math.max(4, Math.ceil((Math.max(...daily.map((d) => d.tests)) * 1.1) / 4) * 4);
  const y = (v: number) => T + innerH - (v / top) * innerH;
  const step = innerW / daily.length;
  const x = (i: number) => L + i * step + step / 2;
  const ticks = kind === "score" ? [0, 50, 100] : [0, top / 2, top];
  // About five date labels (fewer on a narrow chart), always including the last day.
  const every = Math.max(1, Math.round(daily.length / (W < 480 ? 4 : 5)));
  const dateIdx = daily.map((_, i) => i).filter((i) => (daily.length - 1 - i) % every === 0);
  const pts = daily.map((d, i) => (d.avg == null ? null : ([x(i), y(d.avg)] as const)));
  const line = pts.filter(Boolean).map((p, i) => `${i ? "L" : "M"}${p![0]},${p![1]}`).join("");
  const h = hover != null ? daily[hover] : null;
  const lit = (i: number) => i === hover || i === picked;
  // Where the hover card sits: centred on the day, but kept inside the chart near either edge.
  const at = hover != null ? x(hover) / W : 0.5;
  const tipShift = at < 0.25 ? "translate-x-0" : at > 0.75 ? "-translate-x-full" : "-translate-x-1/2";

  return (
    <div ref={box} className="relative" onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block" role="img" aria-label={kind === "score" ? "Average score each day" : "Tests taken each day"}>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="var(--color-line)" strokeDasharray={v === 0 ? undefined : "3 4"} />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="var(--color-ink-muted)">
              {kind === "score" ? `${v}%` : v}
            </text>
          </g>
        ))}
        {kind === "score" && (
          <g>
            {/* The 80% "good score" mark: labelled on the left with the other numbers, clear of the line */}
            <line x1={L} x2={W - R} y1={y(80)} y2={y(80)} stroke="var(--color-success)" strokeDasharray="6 4" opacity={0.6} />
            <text x={L - 8} y={y(80) + 4} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--color-success)">80%</text>
          </g>
        )}
        {/* The picked day (stronger) and the hovered day */}
        {picked != null && <rect x={L + picked * step} y={T} width={step} height={innerH} fill="var(--color-ink)" opacity={0.1} rx={3} />}
        {hover != null && hover !== picked && <rect x={L + hover * step} y={T} width={step} height={innerH} fill="var(--color-ink)" opacity={0.05} rx={3} />}
        {kind === "tests" ? (
          daily.map((d, i) => {
            const bh = (d.tests / top) * innerH;
            return (
              <rect
                key={d.day}
                x={x(i) - step * 0.32}
                y={T + innerH - bh}
                width={step * 0.64}
                height={Math.max(bh, d.tests ? 2 : 0)}
                rx={Math.min(3, step * 0.25)}
                fill="var(--color-primary)"
                opacity={(hover == null && picked == null) || lit(i) ? 0.9 : 0.4}
              />
            );
          })
        ) : (
          <>
            {line && <path d={line} fill="none" stroke="var(--color-ink)" strokeWidth={2} strokeLinejoin="round" />}
            {pts.map((p, i) =>
              p ? <circle key={i} cx={p[0]} cy={p[1]} r={lit(i) ? 5.5 : 3.5} fill={i === picked ? "var(--color-ink)" : "var(--color-panel)"} stroke="var(--color-ink)" strokeWidth={2} /> : null
            )}
          </>
        )}
        {dateIdx.map((i) => (
          <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill={lit(i) ? "var(--color-ink)" : "var(--color-ink-muted)"}>
            {fmtShort(daily[i].day)}
          </text>
        ))}
        {/* Hover and click strips, one per day (the whole column, not just the bar or dot) */}
        {daily.map((d, i) => (
          <rect
            key={`h${d.day}`}
            x={L + i * step}
            y={0}
            width={step}
            height={H}
            fill="transparent"
            style={{ cursor: d.tests ? "pointer" : "default" }}
            onMouseEnter={() => setHover(i)}
            onClick={() => d.tests && onPick(i)}
          />
        ))}
      </svg>

      {/* The same numbers as a table for screen readers (the chart itself is a picture). */}
      <table className="sr-only">
        <caption>{kind === "score" ? "Average score each day" : "Tests taken each day"}</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">{kind === "score" ? "Average score" : "Tests taken"}</th>
          </tr>
        </thead>
        <tbody>
          {daily.map((d) => (
            <tr key={d.day}>
              <th scope="row">{fmtDay(d.day)}</th>
              <td>{kind === "score" ? (d.avg != null ? `${d.avg}%` : "No tests") : d.tests}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {h && hover != null && (
        <div
          className={`pointer-events-none absolute -top-2 z-10 ${tipShift} -translate-y-full whitespace-nowrap rounded-control border border-line bg-panel px-3 py-2 shadow-lg text-[12.5px]`}
          style={{ left: `${at * 100}%` }}
        >
          <p className="font-semibold text-ink">{fmtDay(h.day)}</p>
          <p className="text-ink-muted">
            {h.tests} test{h.tests === 1 ? "" : "s"}
            {h.avg != null ? ` · average ${h.avg}%` : ""}
          </p>
          {h.tests > 0 && <p className="mt-0.5 text-[11.5px] text-ink-soft">Click to see who took them</p>}
        </div>
      )}
    </div>
  );
}

/** The Activity card: both charts share one picked day, and its tests are listed underneath. */
export default function ActivityCharts({ daily, summary, since }: { daily: Day[]; summary: string; since?: string | null }) {
  const [picked, setPicked] = useState<number | null>(null);
  const pick = (i: number) => setPicked((p) => (p === i ? null : i));
  const day = picked != null ? daily[picked] : null;
  return (
    <div className="space-y-6">
      {since && (
        <p className="text-[12px] text-ink-soft">
          Tracking began {new Date(since).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}, so the charts start there.
        </p>
      )}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-[13px] font-semibold text-ink">Tests taken each day</h3>
          <p className="text-[12.5px] text-ink-muted">{summary}</p>
        </div>
        <DailyChart daily={daily} kind="tests" picked={picked} onPick={pick} />
      </div>
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-[13px] font-semibold text-ink">Average score each day</h3>
          <p className="text-[12.5px] text-ink-muted">Green dashed line = 80%, a good score. Click a day to see its tests.</p>
        </div>
        <DailyChart daily={daily} kind="score" picked={picked} onPick={pick} />
      </div>

      {day && (
        <Drawer
          title={fmtDay(day.day)}
          sub={`${day.tests} test${day.tests === 1 ? "" : "s"}${day.avg != null ? ` · average ${day.avg}%` : ""} · click one to open it`}
          onClose={() => setPicked(null)}
        >
          <ul className="divide-y divide-line">
            {day.items.map((a, i) => (
              <li key={i}>
                <PersonRow
                  href={`/admin/users/${a.userId}${a.resultId ? `?test=${a.resultId}` : ""}`}
                  name={a.name}
                  sub={a.where}
                  pct={a.pct}
                  side={fmtTime(a.at)}
                />
              </li>
            ))}
          </ul>
        </Drawer>
      )}
    </div>
  );
}
