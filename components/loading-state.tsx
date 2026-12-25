"use client";

import { useEffect, useState } from "react";

/**
 * Pixel-grid loader with a shimmering label and a live timer.
 *   Drive: square cells, a chevron wave driving right (two waves are always in flight)
 *   Dots:  the same wave with round cells
 *   Orbit: a comet lapping the edge of the grid
 * With reduced motion the grid and label hold still; the timer still ticks.
 * Keyframes are in globals.css (pixel-on, shimmer-text).
 */
const chevron = Array.from({ length: 9 }, (_, i) => ((i % 3) + Math.abs(Math.floor(i / 3) - 1)) * 90);

const ORBIT_ORDER = [0, 1, 2, 5, 8, 7, 6, 3];
const orbit = Array.from({ length: 9 }, (_, i) => {
  const k = ORBIT_ORDER.indexOf(i);
  return k === -1 ? null : k * 110;
});

const PATTERNS: Record<"Drive" | "Dots" | "Orbit", { delays: (number | null)[]; dur: number; round: boolean }> = {
  Drive: { delays: chevron, dur: 650, round: false },
  Dots: { delays: chevron, dur: 650, round: true },
  Orbit: { delays: orbit, dur: 950, round: false },
};

/** Seconds since this appeared, from the clock so a busy page can't make it run slow. */
function useElapsed() {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const t = setInterval(() => setMs(performance.now() - start), 100);
    return () => clearInterval(t);
  }, []);
  const total = ms / 1000;
  return total < 60 ? `${total.toFixed(1)}s` : `${Math.floor(total / 60)}m ${(total % 60).toFixed(1)}s`;
}

export default function LoadingState({ label = "Loading", variant = "Drive" }: { label?: string; variant?: keyof typeof PATTERNS }) {
  const elapsed = useElapsed();
  const { delays, dur, round } = PATTERNS[variant];
  return (
    <div className="flex w-fit items-center gap-4">
      <span aria-hidden className="grid grid-cols-[repeat(3,9px)] gap-[3px]">
        {delays.map((d, i) => (
          <span
            key={i}
            className={`size-[9px] bg-primary motion-reduce:animate-none! ${round ? "rounded-full" : "rounded-[2px]"}`}
            style={{ opacity: d === null ? 0.07 : 0.15, animation: d === null ? "none" : `pixel-on ${dur}ms ease-in-out ${d}ms infinite` }}
          />
        ))}
      </span>
      <span role="status" className="shimmer-text text-[17px] font-medium">
        {label}
      </span>
      <span aria-hidden className="min-w-[4ch] font-mono text-[14px] text-ink-muted tabular-nums">
        {elapsed}
      </span>
    </div>
  );
}
