"use client";

import { useEffect, useRef, type ReactNode } from "react";

export interface PixelSection {
  /** Also the section's anchor ("#courses"). */
  id: string;
  /** A dark band, so the blocks stand out against the sections either side. */
  band?: boolean;
  /** Taller than the screen on large screens, so there is more to scroll through before the next section. */
  tall?: boolean;
  content: ReactNode;
}

const NAV = 64; // the sticky top bar (h-16)
const ROWS = 8;

/** A fixed pseudo-random 0–1 per block, so the pattern never flickers while scrolling. */
function noise(col: number, row: number) {
  const s = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Blocks in the incoming section's colour: sparse at the top, dense at the seam, more as p goes 0 → 1. */
function drawEdge(canvas: HTMLCanvasElement, p: number, color: string) {
  const width = canvas.clientWidth;
  const cell = canvas.clientHeight / ROWS;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(width * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, canvas.clientHeight);
  if (p <= 0) return;
  ctx.fillStyle = color;
  for (let row = 0; row < ROWS; row++) {
    const density = Math.min(0.9, p * 1.05 - ((ROWS - 1 - row) / ROWS) * 0.95);
    if (density <= 0) continue;
    for (let col = 0; col * cell < width; col++) {
      const n = noise(col, row);
      // Blocks about to fill in show faintly first.
      ctx.globalAlpha = n < density ? 1 : n < density + 0.08 ? 0.35 : 0;
      if (ctx.globalAlpha) ctx.fillRect(col * cell, row * cell, cell, cell);
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * Landing page sections that dissolve into each other: once a section has been scrolled to its end it
 * stays put and fades while the next one rises over it behind an edge of pixel blocks.
 * With reduced motion (or before JavaScript runs) the sections simply scroll.
 */
export default function PixelSections({ sections, footer }: { sections: PixelSection[]; footer?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const panels = [...el.querySelectorAll<HTMLElement>("[data-panel]")];
    const contents = panels.map((p) => p.querySelector<HTMLElement>("[data-content]"));
    const edges = panels.map((p) => p.querySelector<HTMLCanvasElement>("canvas"));
    // The footer gets the pixel edge too, but is shorter than the screen, so the section above it scrolls
    // away normally instead of staying half covered.
    const pins = (i: number) => i + 1 < panels.length && !panels[i + 1].hasAttribute("data-footer");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const tops = panels.map((p) => p.getBoundingClientRect().top);
      panels.forEach((panel, i) => {
        // 0 when the next section reaches the bottom of the screen, 1 when it meets the top bar.
        const covered = pins(i) ? (vh - tops[i + 1]) / (vh - NAV) : 0;
        const content = contents[i];
        if (content) content.style.opacity = reduced.matches ? "" : String(Math.min(1, Math.max(0, 1.1 - covered * 1.4)));
        const edge = edges[i];
        if (edge && tops[i] > -1) {
          const p = reduced.matches ? 0 : Math.min(1, Math.max(0, (vh - tops[i]) / ((vh - NAV) * 0.75)));
          drawEdge(edge, p, getComputedStyle(panel.querySelector("footer") ?? panel).backgroundColor);
        }
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Each section pins with its last line at the bottom of the screen, so all of it can be read first.
    const layout = () => {
      panels.forEach((panel, i) => {
        const pin = !reduced.matches && pins(i);
        panel.style.position = pin ? "sticky" : "";
        panel.style.top = pin ? `${Math.min(NAV, window.innerHeight - panel.offsetHeight)}px` : "";
      });
      schedule();
    };
    // Tabbing back to a link in a covered section: scroll to that section so the focus is visible.
    const onFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      const i = panels.findIndex((p) => p.contains(target));
      const next = panels[i + 1];
      if (i < 0 || !next || next.getBoundingClientRect().top >= target.getBoundingClientRect().bottom) return;
      const anchor = panels[i].previousElementSibling;
      if (!anchor) return;
      const start = anchor.getBoundingClientRect().top + window.scrollY;
      const within = target.getBoundingClientRect().top - panels[i].getBoundingClientRect().top;
      const vh = window.innerHeight;
      // Middle of the screen, but never past the point where the next section starts to cover this one.
      const y = Math.min(start + within - vh / 2, start + panels[i].offsetHeight - vh);
      // After the browser's own scroll-to-focus.
      requestAnimationFrame(() => window.scrollTo(0, Math.max(0, y)));
    };

    layout();
    // Opened on a link like "/#courses": the loading screen was up when the browser looked for the section, so go now.
    const linked = panels.find((p) => `#${p.previousElementSibling?.id}` === window.location.hash)?.previousElementSibling;
    if (linked && window.scrollY === 0) linked.scrollIntoView();
    const sizes = new ResizeObserver(layout);
    panels.forEach((p) => sizes.observe(p));
    // Switching light / dark changes the sections' colours, so repaint the blocks.
    const theme = new MutationObserver(schedule);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", layout);
    reduced.addEventListener("change", layout);
    el.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      theme.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", layout);
      reduced.removeEventListener("change", layout);
      el.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div ref={root} className="relative isolate">
      {sections.flatMap((s, i) => [
        // The anchor stays in the page's flow, so links land in the right place even while a section is pinned.
        <div key={`${s.id}-anchor`} id={s.id} className="scroll-mt-16" />,
        <section
          key={s.id}
          data-panel
          style={{ zIndex: i }}
          className={`relative flex min-h-[calc(100svh-4rem)] ${s.tall ? "lg:min-h-[140svh]" : ""} flex-col justify-center bg-ground text-ink ${s.band ? "landing-band dark" : ""}`}
        >
          {i > 0 && <canvas aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-32 w-full sm:h-48" />}
          <div data-content>{s.content}</div>
        </section>,
      ])}
      {footer && (
        <div data-panel data-footer className="relative -mt-px" style={{ zIndex: sections.length }}>
          <canvas aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-32 w-full sm:h-48" />
          {footer}
        </div>
      )}
    </div>
  );
}
