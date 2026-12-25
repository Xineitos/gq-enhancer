"use client";

import { useEffect, useState, type MouseEvent } from "react";

/** The landing page's sections (ids from app/page.tsx), in page order. */
const ITEMS = [
  { id: "top", label: "Home", icon: "M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5.5h4V20" },
  { id: "languages", label: "Languages and tools", icon: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" },
  { id: "how-you-learn", label: "How you learn", icon: "M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.500-1.500V5C17 4.5 14 5 12 6.500V20" },
  { id: "courses", label: "Courses", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { id: "how-it-works", label: "How it works", icon: "M5 6h.01M10 6h9M5 12h.01M10 12h9M5 18h.01M10 18h9" },
];

/**
 * Landing page navigation: round icon buttons over liquid blobs. The blob behind the hovered (or
 * focused) button swells and runs into its neighbours; the goo filter covers the whole blob layer so
 * they merge. In the top bar from md; on phones it floats at the bottom of the screen.
 * Motion is in globals.css (.goo-blob, .goo-button).
 */
export default function GooeyDock() {
  const [over, setOver] = useState<number | null>(null);
  const [current, setCurrent] = useState("top");

  // The section on screen: the last one whose start has passed the middle.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = ITEMS.filter((it) => (document.getElementById(it.id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight / 2);
      setCurrent(passed.at(-1)?.id ?? "top");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    // While the page is still arriving its sections have no place yet, so look again once they do.
    const arrived = new ResizeObserver(schedule);
    arrived.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      arrived.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const go = (e: MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    window.history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
  };

  return (
    <div className="fixed left-1/2 bottom-[calc(1rem+env(safe-area-inset-bottom))] -translate-x-1/2 rounded-full border border-line bg-panel/85 px-4 py-2.5 shadow-float backdrop-blur-xl md:absolute md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
      <svg className="absolute h-0 w-0" aria-hidden>
        <defs>
          <filter id="goo" x="-20%" y="-80%" width="140%" height="260%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -7" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 flex gap-4 opacity-25" style={{ filter: "url(#goo)" }} aria-hidden>
          {ITEMS.map((it, i) => (
            <span key={it.id} data-over={over === i || undefined} className="goo-blob h-9 w-9 shrink-0 rounded-full bg-primary" />
          ))}
        </div>
        <ul className="relative flex gap-4">
          {ITEMS.map((it, i) => {
            const on = current === it.id;
            return (
              <li key={it.id} className="relative">
                <a
                  href={`#${it.id}`}
                  aria-label={it.label}
                  aria-current={on ? "location" : undefined}
                  data-over={over === i || undefined}
                  onClick={(e) => go(e, it.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOver(i)}
                  onPointerLeave={() => setOver(null)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOver(i)}
                  onBlur={() => setOver(null)}
                  className={`goo-button flex h-9 w-9 items-center justify-center rounded-full ${on ? "bg-primary text-on-solid" : "bg-panel/80 text-ink"}`}
                >
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={it.icon} />
                  </svg>
                </a>
                <span
                  aria-hidden
                  className={`pointer-events-none absolute bottom-full left-1/2 mb-4 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-on-solid transition-opacity duration-150 md:bottom-auto md:top-full md:mb-0 md:mt-4 ${over === i ? "opacity-100 delay-100" : "opacity-0"}`}
                >
                  {it.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
