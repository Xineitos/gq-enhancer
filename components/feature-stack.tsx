"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

export interface StackFeature {
  title: string;
  desc: string;
  /** SVG path on a 24 × 24 grid. */
  icon: string;
}

// One slab: a rounded square seen from above at an angle, so its corners point left, right and down.
const HALF = 75;
const RADIUS = 26;
const THICK = 15;
const REACH = 130; // centre to the left or right corner
const SQUASH = 0.577; // how flat something lying on a slab looks

const round = (n: number) => Math.round(n * 10) / 10;

/** The outline of a rounded square on the slab's surface, starting at the left corner and running round the front. */
function outline(half: number, radius: number): [number, number][] {
  const points: [number, number][] = [];
  const c = half - radius;
  const corners = [
    [-c, c, Math.PI / 2], // left
    [c, c, 0], // front
    [c, -c, -Math.PI / 2], // right
    [-c, -c, -Math.PI], // back
  ];
  corners.forEach(([x, y, from]) => {
    for (let i = 0; i <= 14; i++) {
      const a = from + (Math.PI / 2) * (1 - i / 14);
      const px = x + Math.cos(a) * radius;
      const py = y + Math.sin(a) * radius;
      points.push([round((px - py) * 0.866 * 1.06), round((px + py) * 0.5 * 1.06)]);
    }
  });
  return points;
}

const line = (points: [number, number][], drop = 0) => points.map(([x, y]) => `${x} ${round(y + drop)}`).join("L");

const EDGE = outline(HALF, RADIUS);
const INSET = `M${line(outline(HALF - 9, RADIUS - 7))}Z`;
const TOP = `M${line(EDGE)}Z`;
// The part of the outline that faces the viewer: from the leftmost point, past the front, to the rightmost.
const leftmost = EDGE.reduce((best, p, i) => (p[0] < EDGE[best][0] ? i : best), 0);
const rightmost = EDGE.reduce((best, p, i) => (p[0] > EDGE[best][0] ? i : best), 0);
const FRONT = EDGE.slice(leftmost, rightmost + 1);
const SIDE = `M${line(FRONT)}L${line([...FRONT].reverse(), THICK)}Z`;
const RIM = `M${line(FRONT, THICK)}`;

/** Closed, the stack is stepped like a machine: a small cap on top (the first feature), a body and a wide base. */
const closedScale = (i: number, count: number) => (i === 0 ? 0.72 : i === count - 1 ? 1.15 : 1);

/**
 * "How you learn" on the landing page: a closed stack of slabs, one per feature, the first on top. Hovering (or tapping,
 * or pressing Enter) pulls the slabs apart and shows a callout for each. A click keeps it open.
 */
export default function FeatureStack({ features }: { features: StackFeature[] }) {
  const [near, setNear] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [lit, setLit] = useState<number | null>(null);
  const float = useRef<HTMLDivElement>(null);
  const closing = useRef(0);
  const id = useId();
  const open = near || pinned;
  const middle = (features.length - 1) / 2;
  // Closed, the light sits in the seam above the base. Open, it starts at the top and follows the pointer.
  const glowing = open ? (lit ?? 0) : features.length - 2;

  // A slow drift, unless the visitor prefers less motion.
  useEffect(() => {
    if (!float.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const drift = float.current.animate([{ transform: "translateY(-4px)" }, { transform: "translateY(4px)" }], {
      duration: 3200,
      direction: "alternate",
      iterations: Infinity,
      easing: "ease-in-out",
    });
    return () => drift.cancel();
  }, []);
  useEffect(() => () => window.clearTimeout(closing.current), []);

  const enter = () => window.clearTimeout(closing.current);
  const leave = () => {
    enter();
    setLit(null);
    // A moment's grace, so brushing past the edge doesn't snap it shut.
    closing.current = window.setTimeout(() => setNear(false), 220);
  };

  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && enter()}
      onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
      className="mx-auto max-w-[1180px] [--gap:52px] [--slab-left:var(--color-tint)] [--slab-right:color-mix(in_srgb,var(--color-tint)_88%,black)] lg:[--gap:80px]"
    >
      <div ref={float} className="lg:relative">
        <div
          className={`relative transition-[height] duration-700 ease-[cubic-bezier(0.3,0.9,0.3,1)] motion-reduce:transition-none lg:h-[640px] ${
            open ? "h-[470px]" : "h-[330px]"
          }`}
        >
          {/* Only the slabs react to the pointer, not the empty space around them. */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            aria-label={`${open ? "Close" : "Open"} the stack of ${features.length} ways you learn`}
            onClick={() => {
              setPinned(!pinned);
              if (pinned) setNear(false);
            }}
            className="pointer-events-none absolute inset-y-0 left-1/2 flex w-[320px] max-w-full -translate-x-1/2 items-center rounded-card"
          >
            <svg viewBox="-160 -160 320 320" className="h-[320px] w-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id={`${id}-side`} gradientUnits="userSpaceOnUse" x1={-REACH} x2={REACH} y1="0" y2="0">
                  <stop offset="0.42" style={{ stopColor: "var(--slab-left)" }} />
                  <stop offset="0.58" style={{ stopColor: "var(--slab-right)" }} />
                </linearGradient>
                <filter id={`${id}-soft`} x="-40%" y="-60%" width="180%" height="240%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
              </defs>
              {/* Drawn from the base up, so each slab covers the one below it. */}
              {features.map((f, i) => ({ f, i })).reverse().map(({ f, i }) => {
                const offset = i - middle;
                const cap = i === 0;
                return (
                  <g
                    key={f.title}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "mouse") return;
                      setNear(true);
                      setLit(i);
                    }}
                    className="pointer-events-auto cursor-pointer transition-transform duration-700 ease-[cubic-bezier(0.3,1.25,0.4,1)] motion-reduce:transition-none"
                    style={{
                      transform: open
                        ? `translateY(calc(${offset} * var(--gap)))`
                        : `translateY(${offset * (THICK + 1)}px) scale(${closedScale(i, features.length)})`,
                      transitionDelay: `${Math.abs(offset) * 25}ms`,
                    }}
                  >
                    {/* Shadow on whatever is below; lighter between slabs than on the floor. */}
                    <path
                      d={TOP}
                      transform={`translate(0 ${THICK + 14})`}
                      filter={`url(#${id}-soft)`}
                      className={`fill-black ${i === features.length - 1 ? "opacity-20 dark:opacity-60" : "opacity-10 dark:opacity-40"}`}
                    />
                    {/* The lit edge. Its soft halo is for light mode only: in dark mode it would glow. */}
                    <g className={`fill-none stroke-primary transition-opacity duration-300 ${glowing === i ? "" : "opacity-0"}`}>
                      <path d={RIM} strokeWidth="12" filter={`url(#${id}-soft)`} className="opacity-40 dark:hidden" />
                      <path d={RIM} strokeWidth="5" strokeLinecap="round" />
                    </g>
                    <path d={SIDE} fill={`url(#${id}-side)`} />
                    <path d={TOP} strokeWidth="1" className="fill-panel stroke-line" />
                    <path d={INSET} fill="none" strokeWidth="1" className="stroke-line" />
                    {cap ? (
                      <g fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
                        {[6, 4, 2, 0].map((drop) => (
                          <path
                            key={drop}
                            transform={`translate(0 ${drop - 4}) scale(1 ${SQUASH})`}
                            d="M-28 -24L-54 0L-28 24M28 -24L54 0L28 24M10 -34L-10 34"
                            className={drop ? "stroke-ink-muted" : "stroke-ink"}
                          />
                        ))}
                      </g>
                    ) : (
                      <text
                        transform={`translate(0 59) scale(1.15 ${SQUASH})`}
                        textAnchor="middle"
                        className={`text-[17px] font-semibold tabular-nums transition-[fill,opacity] duration-300 ${open ? "" : "opacity-0"} ${glowing === i ? "fill-link" : "fill-ink-soft"}`}
                      >
                        {`0${i + 1}`}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </button>
          <p
            className={`pointer-events-none absolute inset-x-0 bottom-0 text-center text-[13px] text-ink-muted transition-opacity duration-300 lg:bottom-[110px] ${open ? "opacity-0" : ""}`}
            aria-hidden
          >
            <span className="pointer-coarse:hidden">Hover to see what&apos;s inside</span>
            <span className="hidden pointer-coarse:inline">Tap to see what&apos;s inside</span>
          </p>
        </div>

        {/* Large screens: callouts either side, each level with its slab. Smaller: a list that folds out below. */}
        <div
          className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.3,0.9,0.3,1)] motion-reduce:transition-none lg:static lg:block ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <ol id={id} className="grid min-h-0 gap-3 overflow-hidden sm:grid-cols-2 lg:static lg:block lg:overflow-visible">
            {features.map((f, i) => {
              const left = i % 2 === 0;
              return (
                <li
                  key={f.title}
                  onPointerEnter={() => setLit(i)}
                  style={{ "--level": i - middle, transitionDelay: open ? `${180 + i * 60}ms` : "0ms" } as CSSProperties}
                  className={`relative transition-[opacity,visibility,translate] duration-500 motion-reduce:transition-none lg:absolute lg:top-[calc(50%+var(--level)*var(--gap))] lg:w-[min(330px,calc(50%-178px))] lg:-translate-y-1/2 ${
                    left ? "lg:right-[calc(50%+178px)]" : "lg:left-[calc(50%+178px)]"
                  } ${open ? "" : `invisible opacity-0 ${left ? "lg:translate-x-4" : "lg:-translate-x-4"}`}`}
                >
                  <div
                    className={`h-full rounded-card border bg-panel p-4 transition-colors duration-300 sm:p-5 lg:py-4 ${
                      glowing === i ? "border-primary" : "border-line"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`text-[12px] font-medium tabular-nums transition-colors duration-300 ${glowing === i ? "text-link" : "text-ink-muted"}`} aria-hidden>{`0${i + 1}`}</span>
                      <h3 className="min-w-0 flex-1 text-[16px] font-semibold leading-snug text-ink">{f.title}</h3>
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 text-ink-muted" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d={f.icon} />
                      </svg>
                    </div>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">{f.desc}</p>
                  </div>
                  {/* The line from the callout to its slab. */}
                  <span
                    aria-hidden
                    className={`absolute top-1/2 hidden h-px w-[34px] bg-ink/25 lg:block ${left ? "left-[calc(100%+4px)]" : "right-[calc(100%+4px)]"}`}
                  >
                    <span
                      className={`absolute -top-[3px] h-[7px] w-[7px] rounded-full transition-colors duration-300 ${left ? "left-0" : "right-0"} ${
                        glowing === i ? "bg-primary" : "bg-ink-soft/50"
                      }`}
                    />
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
