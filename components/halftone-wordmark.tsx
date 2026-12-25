"use client";

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; r: number; heat: number };

export interface HalftoneWordmarkProps {
  text: string;
  /** Font, weight and dot color all come from CSS (font-*, text-*). */
  className?: string;
  /** Cursor influence, as a fraction of the wordmark's width. */
  reach?: number;
  /** Below this width in px, each word gets its own line. */
  stackBelow?: number;
}

const SAMPLES = 4; // per cell, per axis

export function HalftoneWordmark({
  text,
  className = "",
  reach = 0.09,
  stackBelow = 640,
}: HalftoneWordmarkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const pointer = { x: 0, y: 0, active: false };

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let cell = 0;
    let dpr = 1;
    let color = "";
    let frame = 0;
    let last = 0;
    let disposed = false;

    /** Paint one frame. Returns true while any dot is still moving. */
    const paint = (dt: number) => {
      const radius = Math.max(width * reach, 56);
      const rise = 1 - Math.exp(-dt / 60);
      const fall = 1 - Math.exp(-dt / 380);
      let moving = false;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.beginPath();

      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const dist = Math.hypot(dx, dy) || 1;
        let target = 0;
        if (pointer.active && dist < radius) {
          const t = 1 - dist / radius;
          target = t * t * (3 - 2 * t);
        }

        const gap = target - dot.heat;
        if (Math.abs(gap) > 0.004) {
          dot.heat += gap * (gap > 0 ? rise : fall);
          moving = true;
        } else {
          dot.heat = target;
        }

        // Letter dots shrink and drift outward; empty cells faintly light up.
        const h = dot.heat;
        const r = dot.r * (1 - 0.72 * h) + (dot.r < 0.1 ? h * cell * 0.13 : 0);
        if (r < 0.15) continue;
        const push = h * cell * 0.9;
        const x = dot.x + (dx / dist) * push;
        const y = dot.y + (dy / dist) * push;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }

      ctx.fill();
      return moving;
    };

    const tick = (now: number) => {
      const moving = paint(Math.min(now - last, 48));
      last = now;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const recolor = () => {
      color = getComputedStyle(canvas).color;
      paint(0);
    };

    /** Rasterize the text off screen, then turn coverage into dot sizes. */
    const layout = () => {
      width = wrap.clientWidth;
      if (!width) return;

      const style = getComputedStyle(canvas);
      const font = (px: number) =>
        `${style.fontWeight} ${px}px ${style.fontFamily}`;
      const words = text.trim().split(/\s+/);
      const lines = width < stackBelow ? words : [words.join(" ")];

      const buffer = document.createElement("canvas");
      const bctx = buffer.getContext("2d", { willReadFrequently: true });
      if (!bctx) return;

      const setFont = (px: number) => {
        bctx.font = font(px);
        bctx.letterSpacing = `${-0.035 * px}px`;
      };

      setFont(100);
      const inkWidth = Math.max(
        1,
        ...lines.map((line) => {
          const m = bctx.measureText(line);
          return m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
        }),
      );
      const size = (100 * width) / inkWidth;

      setFont(size);
      const metrics = lines.map((line) => bctx.measureText(line));
      const baselines: number[] = [];
      let y = 0;
      metrics.forEach((m, i) => {
        if (i) y += metrics[i - 1].actualBoundingBoxDescent + size * 0.06;
        y += m.actualBoundingBoxAscent;
        baselines.push(y);
      });

      // Let the page edge clip descenders so the word sits on the floor.
      const descent = metrics[metrics.length - 1].actualBoundingBoxDescent;
      cell = Math.min(9, Math.max(3.5, width / 170));
      height = Math.ceil(y + descent * 0.6);

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;

      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);
      const scale = SAMPLES / cell;
      buffer.width = cols * SAMPLES;
      buffer.height = rows * SAMPLES;
      setFont(size); // resizing a canvas resets its state
      bctx.setTransform(scale, 0, 0, scale, 0, 0);
      lines.forEach((line, i) => {
        bctx.fillText(line, metrics[i].actualBoundingBoxLeft, baselines[i]);
      });

      const { data } = bctx.getImageData(0, 0, buffer.width, buffer.height);
      dots = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          let sum = 0;
          for (let sy = 0; sy < SAMPLES; sy++) {
            for (let sx = 0; sx < SAMPLES; sx++) {
              const px = col * SAMPLES + sx;
              const py = row * SAMPLES + sy;
              sum += data[(py * buffer.width + px) * 4 + 3];
            }
          }
          const coverage = sum / (255 * SAMPLES * SAMPLES);
          dots.push({
            x: (col + 0.5) * cell,
            y: (row + 0.5) * cell,
            r: coverage < 0.06 ? 0 : Math.sqrt(coverage) * cell * 0.46,
            heat: 0,
          });
        }
      }
      recolor();
    };

    const onMove = (e: PointerEvent) => {
      if (reduced.matches) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      pointer.active = true;
      wake();
    };
    const onLeave = () => {
      pointer.active = false;
      wake();
    };

    const resize = new ResizeObserver(() => {
      if (wrap.clientWidth !== width) layout();
    });
    // Covers class and data-theme togglers such as next-themes.
    const theme = new MutationObserver(recolor);
    const themeAttrs = {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    };

    layout();
    resize.observe(wrap);
    theme.observe(document.documentElement, themeAttrs);
    theme.observe(document.body, themeAttrs);
    dark.addEventListener("change", recolor);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);

    // Canvas text does not re-render when a web font arrives, so do it here.
    const { fontWeight, fontFamily } = getComputedStyle(canvas);
    document.fonts
      .load(`${fontWeight} 100px ${fontFamily}`, text)
      .then((faces) => {
        if (faces.length && !disposed) layout();
      })
      .catch(() => {});

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      dark.removeEventListener("change", recolor);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
    };
  }, [text, reach, stackBelow]);

  return (
    <div className="w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={text}
        className={`block w-full ${className}`}
      />
    </div>
  );
}
