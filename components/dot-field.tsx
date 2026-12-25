"use client";

import { useEffect, useRef } from "react";

const GAP = 3; // px between dots; each dot is 1px
const REVEAL = 550; // ms for the dots to spread from the centre to the corners
const FADE = 250; // ms to fade out again
const LEVELS = [0.12, 0.2, 0.3, 0.3, 0.45, 0.6, 0.8, 1];

/** A fixed pseudo-random 0–1 for a dot. */
function noise(a: number, b: number) {
  const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * A field of tiny dots that spreads out from the centre while `active`, shimmering, brightest at the
 * top. Fills its nearest positioned parent. It only draws while it can be seen.
 */
export default function DotField({ active, colors }: { active: boolean; colors: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !active) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    const cols = Math.floor(width / GAP);
    const rows = Math.floor(height / GAP);
    const far = Math.hypot(width / 2, height / 2);
    const dots = Array.from({ length: cols * rows }, (_, i) => {
      const x = (i % cols) * GAP + 1;
      const y = Math.floor(i / cols) * GAP + 1;
      return {
        x,
        y,
        seed: noise(i, 1),
        color: colors[Math.floor(noise(i, 2) * colors.length)],
        // When the spreading edge arrives, 0–1, roughened so the edge isn't a clean circle.
        at: (Math.hypot(x - width / 2, y - height / 2) / far) * 0.8 + noise(i, 3) * 0.2,
        fade: Math.pow(1 - y / height, 1.3),
      };
    });

    const draw = (ms: number) => {
      const reached = ms / REVEAL;
      ctx.clearRect(0, 0, width, height);
      dots.forEach((d, i) => {
        if (d.at > reached) return;
        // Each dot picks a new brightness every couple of seconds, at its own moment.
        const turn = Math.floor(ms / 2200 + d.seed);
        const level = LEVELS[Math.floor(noise(i, turn + 4) * LEVELS.length)];
        const edge = Math.max(0, 1 - (reached - d.at) * 5); // the spreading edge glints
        ctx.globalAlpha = Math.min(1, level * d.fade + edge * 0.35);
        ctx.fillStyle = d.color;
        ctx.fillRect(d.x, d.y, 1, 1);
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(REVEAL * 2);
      return;
    }
    let frame = 0;
    let last = -Infinity;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      // Every frame while spreading, then a slow shimmer.
      if (now - start < REVEAL * 1.4 || now - last > 80) {
        draw(now - start);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, colors]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity: active ? 1 : 0, transition: active ? "none" : `opacity ${FADE}ms ease-out` }}
    />
  );
}
