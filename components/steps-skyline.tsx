"use client";

import { useEffect, useRef, useState } from "react";

export interface SkylineStep {
  n: string;
  title: string;
  desc: string;
  /** A real figure for the step. */
  stat: { value: number; unit: string; note: string };
}

type View = "flat" | "3d";
type RGB = [number, number, number];

const ROWS = 11;
const ZONE_COLS = 17;
const ZONES = 3;
const LENGTH = ZONES * ZONE_COLS;
const YAW = 0.62;
const PITCH = 0.56;
const GAP = 0.07; // half the space between two blocks
/** The legend's swatches, one per height level: greys for the early steps, ultramarine for the tall blocks. */
const LEVELS = [
  "var(--color-line)",
  "color-mix(in srgb, var(--color-ink-soft) 45%, var(--color-line))",
  "color-mix(in srgb, var(--color-ink-soft) 80%, var(--color-line))",
  "color-mix(in srgb, var(--color-primary) 65%, var(--color-panel))",
  "var(--color-primary)",
];
const REVIEWS = [1, 3, 6, 10, 15]; // review columns drift apart, like the daily review's spacing

/** Seen from above, the light flat tiles spell this. Each string is a row of the skyline, from the back. */
const WORD = [
  "                                                   ",
  "  ###            #         ####                    ",
  " #   #           #         #   #                   ",
  " #      ###   ####  ###    #   # # ##  ###  ####   ",
  " #     #   # #   # #   #   ####  ##   #   # #   #  ",
  " #     #   # #   # #####   #     #    ##### #   #  ",
  " #   # #   # #   # #       #     #    #     #   #  ",
  "  ###   ###   ####  ###    #     #     ###  ####   ",
  "                                            #      ",
  "                                            #      ",
  "                                                   ",
];
const inWord = (col: number, row: number) => WORD[row]?.[col] === "#";

interface Block {
  zone: number;
  x: number;
  y: number;
  h: number;
  level: number;
}

/** A fixed pseudo-random 0 to 1 per block, so the skyline is the same on every visit. */
function noise(col: number, row: number) {
  const s = Math.sin(col * 91.7 + row * 233.3) * 43758.5453;
  return s - Math.floor(s);
}

/** Learn: low and steady. Practise: waves of review. Test: towers, ending in the master test. */
function blockHeight(zone: number, col: number, row: number) {
  const n = noise(zone * ZONE_COLS + col, row);
  const t = col / (ZONE_COLS - 1);
  if (zone === 0) return 0.25 + n * (0.5 + t * 0.6);
  if (zone === 1) return REVIEWS.includes(col) ? 1.3 + n * 2 + t * 0.6 : 0.35 + n * 0.8;
  if (col >= ZONE_COLS - 3 && row >= 3 && row <= 7) return 7.2 + n * 1.6;
  return n > 0.74 - t * 0.14 ? 2.8 + n * 1.6 + t * 1.4 : 0.6 + n * 1.5;
}

const levelOf = (h: number) => (h === 0 ? 0 : h < 0.75 ? 1 : h < 1.7 ? 2 : h < 3.6 ? 3 : 4);

const BLOCKS: Block[] = [];
for (let zone = 0; zone < ZONES; zone++)
  for (let col = 0; col < ZONE_COLS; col++)
    for (let row = 0; row < ROWS; row++) {
      const word = inWord(zone * ZONE_COLS + col, row);
      const h = word ? 0 : blockHeight(zone, col, row);
      BLOCKS.push({ zone, x: zone * ZONE_COLS + col - LENGTH / 2, y: row - ROWS / 2, h, level: levelOf(h) });
    }
/** The master test: the three tallest blocks get a gold top. */
const SUMMIT = new Set([...BLOCKS].sort((a, b) => b.h - a.h).slice(0, 3));
const PEAKS = Array.from({ length: ZONES }, (_, z) => Math.max(...BLOCKS.filter((b) => b.zone === z).map((b) => b.h)));

const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c: RGB) => `rgb(${c.map(Math.round).join(",")})`;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Draws the skyline on a canvas and handles orbiting. Only draws while something is changing. */
function createSkyline(
  canvas: HTMLCanvasElement,
  titles: string[],
  on: { hover: (zone: number | null) => void; pick: (zone: number) => void },
) {
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let panel: RGB = [0, 0, 0];
  let line: RGB = [0, 0, 0];
  let ink: RGB = [255, 255, 255];
  let soft: RGB = [128, 128, 128];
  let primary: RGB = [128, 128, 255];
  let gold: RGB = [255, 200, 80];
  let font = "sans-serif";

  // Everything animated has a current value that eases towards its target.
  const now = { yaw: YAW, pitch: PITCH, rise: 1, focus: [1, 1, 1] };
  const goal = { yaw: YAW, pitch: PITCH, rise: 1, focus: [1, 1, 1] };
  let grow = 0; // 0 to 1: the blocks rise from the first column to the last
  let growing = false;
  let view: View = "3d";
  let frame = 0;
  let last = 0;
  let hits: { zone: number; points: number[] }[] = [];

  const readColours = () => {
    if (!ctx) return;
    const style = getComputedStyle(canvas);
    font = style.fontFamily;
    const read = (name: string): RGB => {
      ctx.fillStyle = style.getPropertyValue(name).trim(); // the canvas normalises any colour to #rrggbb
      const v = parseInt(String(ctx.fillStyle).slice(1, 7), 16);
      return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
    };
    panel = read("--color-panel");
    line = read("--color-line");
    ink = read("--color-ink");
    soft = read("--color-ink-soft");
    primary = read("--color-primary");
    gold = read("--color-gold");
  };

  const draw = () => {
    if (!ctx || !width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const cos = Math.cos(now.yaw);
    const sin = Math.sin(now.yaw);
    const tilt = Math.sin(now.pitch);
    const lift = Math.cos(now.pitch) * now.rise;
    const px = (x: number, y: number) => x * cos - y * sin;
    const py = (x: number, y: number, z: number) => (x * sin + y * cos) * tilt - z * lift;

    // 0 at the usual angle, 1 from straight above.
    const above = clamp((tilt - Math.sin(PITCH)) / (1 - Math.sin(PITCH)), 0, 1);

    // Fit the whole skyline to the canvas at every angle.
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    PEAKS.forEach((peak, z) => {
      const from = z * ZONE_COLS - LENGTH / 2;
      for (const x of [from, from + ZONE_COLS])
        for (const y of [-ROWS / 2, ROWS / 2]) {
          x0 = Math.min(x0, px(x, y));
          x1 = Math.max(x1, px(x, y));
          y0 = Math.min(y0, py(x, y, peak));
          y1 = Math.max(y1, py(x, y, 0));
        }
    });
    const label = width < 560 ? 11 : 13;
    const padX = 20;
    const padTop = 16;
    const padBottom = label + 22;
    const scale = Math.min((width - padX * 2) / (x1 - x0), (height - padTop - padBottom) / (y1 - y0));
    const ox = width / 2 - ((x0 + x1) / 2) * scale;
    const oy = padTop + (height - padTop - padBottom) / 2 - ((y0 + y1) / 2) * scale;

    const usual = [line, mix(line, soft, 0.45), mix(line, soft, 0.8), mix(primary, panel, 0.35), primary];
    // The more it's seen from above, the more the word stands out: light tiles on darker ones, in both themes.
    const fromAbove =
      ink[0] > panel[0]
        ? [ink, mix(line, soft, 0.12), mix(line, soft, 0.28), mix(primary, panel, 0.6), mix(primary, panel, 0.35)]
        : [line, mix(line, soft, 0.65), mix(line, soft, 0.9), mix(primary, panel, 0.2), primary];
    const faded = (c: RGB, zone: number) => mix(c, panel, (1 - now.focus[zone]) * 0.72);
    const tone = Array.from({ length: ZONES }, (_, z) =>
      usual.map((c, level) => {
        const base = faded(mix(c, fromAbove[level], above), z);
        return { top: css(base), side: css(mix(base, panel, 0.34)), end: css(mix(base, panel, 0.58)) };
      }),
    );
    const summit = css(faded(gold, ZONES - 1));

    // Far columns and rows first, so nearer blocks cover them.
    const cols = sin >= 0 ? 1 : -1;
    const rows = cos >= 0 ? 1 : -1;
    const total = ZONES * ZONE_COLS;
    hits = [];
    const face = (points: number[], fill: string, zone: number) => {
      ctx.beginPath();
      ctx.moveTo(points[0], points[1]);
      for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      hits.push({ zone, points });
    };
    for (let i = 0; i < total; i++) {
      const c = cols > 0 ? i : total - 1 - i;
      const up = clamp(grow * 1.7 - (c / total) * 0.7, 0, 1);
      const ease = 1 - (1 - up) ** 3;
      for (let j = 0; j < ROWS; j++) {
        const b = BLOCKS[c * ROWS + (rows > 0 ? j : ROWS - 1 - j)];
        const z = b.h * ease;
        const fill = tone[b.zone][b.level];
        const ax = b.x + GAP;
        const bx = b.x + 1 - GAP;
        const ay = b.y + GAP;
        const by = b.y + 1 - GAP;
        const at = (x: number, y: number, up: number) => [ox + px(x, y) * scale, oy + py(x, y, up) * scale];
        if (z * lift > 0.01) {
          const ex = cols > 0 ? bx : ax;
          const ey = rows > 0 ? by : ay;
          if (Math.abs(sin) > 0.001) face([...at(ex, ay, 0), ...at(ex, by, 0), ...at(ex, by, z), ...at(ex, ay, z)], fill.end, b.zone);
          if (Math.abs(cos) > 0.001) face([...at(ax, ey, 0), ...at(bx, ey, 0), ...at(bx, ey, z), ...at(ax, ey, z)], fill.side, b.zone);
        }
        face([...at(ax, ay, z), ...at(bx, ay, z), ...at(bx, by, z), ...at(ax, by, z)], SUMMIT.has(b) ? summit : fill.top, b.zone);
      }
    }

    // Step names along the near edge.
    ctx.font = `600 ${label}px ${font}`;
    ctx.textBaseline = "top";
    ctx.textAlign = Math.abs(sin) < 0.12 ? "center" : sin * cos > 0 ? "right" : "left";
    titles.forEach((title, z) => {
      const x = z * ZONE_COLS - LENGTH / 2 + ZONE_COLS / 2;
      const y = (ROWS / 2 + 0.7) * rows;
      const sx = ox + px(x, y) * scale;
      const text = ctx.measureText(title).width;
      const lo = ctx.textAlign === "right" ? text + 4 : ctx.textAlign === "center" ? text / 2 + 4 : 4;
      const hi = ctx.textAlign === "left" ? width - text - 4 : ctx.textAlign === "center" ? width - text / 2 - 4 : width - 4;
      ctx.fillStyle = css(mix(ink, panel, (1 - now.focus[z]) * 0.55));
      ctx.fillText(title, clamp(sx, lo, hi), oy + py(x, y, 0) * scale + 3);
    });
  };

  const step = (time: number) => {
    frame = 0;
    const dt = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
    last = time;
    const k = reduced.matches ? 1 : 1 - Math.exp(-dt * 9);
    let moving = false;
    const ease = (from: number, to: number) => {
      if (Math.abs(to - from) < 0.002) return to;
      moving = true;
      return from + (to - from) * k;
    };
    now.yaw = ease(now.yaw, goal.yaw);
    now.pitch = ease(now.pitch, goal.pitch);
    now.rise = ease(now.rise, goal.rise);
    now.focus = now.focus.map((f, z) => ease(f, goal.focus[z]));
    if (growing && grow < 1) {
      grow = reduced.matches ? 1 : Math.min(1, grow + dt / 1.5);
      moving = true;
    }
    draw();
    if (moving) schedule();
    else last = 0;
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  /** The step under a point, from the nearest block backwards. */
  const zoneAt = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    for (let i = hits.length - 1; i >= 0; i--) {
      const p = hits[i].points;
      let inside = false;
      for (let a = 0, b = p.length - 2; a < p.length; b = a, a += 2)
        if (p[a + 1] > y !== p[b + 1] > y && x < ((p[b] - p[a]) * (y - p[a + 1])) / (p[b + 1] - p[a + 1]) + p[a]) inside = !inside;
      if (inside) return hits[i].zone;
    }
    return null;
  };

  let drag: { id: number; x: number; y: number; yaw: number; pitch: number; moved: boolean } | null = null;
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || !e.isPrimary) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: goal.yaw, pitch: goal.pitch, moved: false };
  };
  const move = (e: PointerEvent) => {
    if (!drag || drag.id !== e.pointerId) {
      if (e.pointerType === "mouse") on.hover(zoneAt(e));
      return;
    }
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      canvas.setPointerCapture(e.pointerId);
      on.hover(null);
    }
    if (view === "flat") return;
    goal.yaw = drag.yaw - dx * 0.008;
    goal.pitch = clamp(drag.pitch + dy * 0.006, 0.28, 1.3);
    schedule();
  };
  const up = (e: PointerEvent) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved) {
      const zone = zoneAt(e);
      if (zone !== null) on.pick(zone);
    }
    drag = null;
  };
  const cancel = () => {
    drag = null;
  };
  const leave = () => on.hover(null);
  const pose = () => {
    // Unwind whole turns first, so a reset takes the short way round.
    now.yaw = Math.atan2(Math.sin(now.yaw), Math.cos(now.yaw));
    goal.yaw = view === "flat" ? 0 : YAW;
    goal.pitch = view === "flat" ? Math.PI / 2 : PITCH;
    goal.rise = view === "flat" ? 0 : 1;
    schedule();
  };

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("dblclick", pose);

  const size = new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    draw(); // straight away: resizing a canvas clears it
  });
  size.observe(canvas);
  const seen = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      growing = true;
      seen.disconnect();
      schedule();
    },
    { threshold: 0.35 },
  );
  seen.observe(canvas);
  // Switching light / dark changes the band's greys.
  const theme = new MutationObserver(() => {
    readColours();
    schedule();
  });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  readColours();

  return {
    setView(next: View) {
      if (next === view) return;
      view = next;
      pose();
    },
    setActive(zone: number | null) {
      goal.focus = goal.focus.map((_, z) => (zone === null || zone === z ? 1 : 0));
      schedule();
    },
    destroy() {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", cancel);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("dblclick", pose);
    },
  };
}

const VIEWS: { id: View; label: string; icon: string }[] = [
  { id: "flat", label: "Flat view", icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
  { id: "3d", label: "3D view", icon: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" },
];

/**
 * "How it works" on the landing page: a 3D skyline of blocks that climbs through the three steps, with the
 * steps themselves in the same card. Pointing at a step lights up its part of the skyline, and the other way round.
 * The blocks are an illustration, not a student's data; the steps' figures are real and passed in.
 */
export default function StepsSkyline({ steps }: { steps: SkylineStep[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const skyline = useRef<ReturnType<typeof createSkyline> | null>(null);
  const [view, setView] = useState<View>("3d");
  const [hovered, setHovered] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const active = hovered ?? picked;
  const titles = steps.map((s) => s.title).join("|");

  useEffect(() => {
    if (!canvas.current) return;
    const s = createSkyline(canvas.current, titles.split("|"), {
      hover: setHovered,
      pick: (i) => setPicked((p) => (p === i ? null : i)),
    });
    skyline.current = s;
    return () => {
      s.destroy();
      skyline.current = null;
    };
  }, [titles]);
  useEffect(() => skyline.current?.setView(view), [view, titles]);
  useEffect(() => skyline.current?.setActive(active), [active, titles]);

  const dim = (i: number) => active !== null && active !== i;

  return (
    <div className="rounded-card border border-line bg-panel p-4 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[16px] sm:text-[18px] font-semibold text-ink">From first read to master test</h2>
        <div role="group" aria-label="Skyline view" className="flex shrink-0 rounded-full border border-line p-1">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-label={v.label}
              title={v.label}
              aria-pressed={view === v.id}
              onClick={() => setView(v.id)}
              className={`inline-flex h-8 w-10 cursor-pointer items-center justify-center rounded-full transition-colors ${
                view === v.id ? "bg-primary text-on-solid" : "text-ink-muted hover:text-ink"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" aria-hidden>
                <path d={v.icon} />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-4">
        {/* pan-y: a sideways swipe turns the skyline, an up or down swipe still scrolls the page. */}
        <canvas
          ref={canvas}
          role="img"
          aria-label={`A skyline of blocks in three parts that climbs from ${steps.map((s) => s.title).join(" to ")}. From above, the light blocks spell Code Prep.`}
          className="block h-[200px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[340px] lg:h-[440px]"
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[12px] text-ink-muted">
        <p>{view === "3d" ? "Drag to turn · double-click to reset" : "Switch to 3D to see it climb"}</p>
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="mr-1">First read</span>
          {LEVELS.map((color) => (
            <span key={color} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: color }} />
          ))}
          <span className="ml-1">Master test</span>
        </div>
      </div>

      {/* The three steps. Pointing at one, or picking it, lights up its part of the skyline. */}
      <ol className="mt-5 grid border-t border-line md:grid-cols-3 md:divide-x md:divide-line md:pt-6">
        {steps.map((s, i) => (
          <li
            key={s.n}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
            onPointerLeave={() => setHovered(null)}
            className="relative flex flex-col border-line py-5 not-first:border-t md:px-6 md:py-0 md:not-first:border-t-0 md:first:pl-0 md:last:pr-0"
          >
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold transition-colors duration-300 ${
                  dim(i) ? "bg-line text-ink" : "bg-primary text-on-solid"
                }`}
              >
                {s.n}
              </span>
              <h3 className="text-[18px] font-semibold text-ink">
                {/* The button covers the whole step. */}
                <button
                  type="button"
                  aria-pressed={picked === i}
                  onClick={() => setPicked((p) => (p === i ? null : i))}
                  className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-control focus-visible:shadow-none! focus-visible:after:ring-2 focus-visible:after:ring-focus"
                >
                  {s.title}
                </button>
              </h3>
            </div>
            <p className="mb-4 mt-3 max-w-[52ch] text-[14px] leading-relaxed text-ink-muted">{s.desc}</p>
            <p className="mt-auto flex items-center gap-2.5">
              <span className="text-[32px] font-bold leading-none tracking-tight text-ink tabular-nums sm:text-[38px]">{s.stat.value}</span>
              <span className="text-[13px] leading-snug">
                <span className="block text-ink">{s.stat.unit}</span>
                <span className="block text-ink-muted">{s.stat.note}</span>
              </span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
