"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { LANDING_SECTIONS as ITEMS } from "@/lib/landing-sections";

const GAPS = "gap-1.5 min-[360px]:gap-2.5 md:gap-3 lg:gap-4";
const SIGN_IN = ITEMS.length; // its place in the row, after the sections
const PILL = "h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-semibold sm:px-4";

/**
 * Landing page navigation: round icon buttons over liquid blobs. The blob behind the hovered (or
 * focused) button swells and runs into its neighbours; the goo filter covers the whole blob layer so
 * they merge. Sign in is the last item, as words rather than an icon. In the top bar from md; on phones
 * the dock floats at the bottom of the screen.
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
    <div className="fixed left-1/2 bottom-[calc(1rem+env(safe-area-inset-bottom))] w-max -translate-x-1/2 rounded-full border border-line bg-panel/85 px-2.5 py-2.5 shadow-float backdrop-blur-xl md:absolute md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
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
        <div className={`pointer-events-none absolute inset-0 flex ${GAPS} opacity-25`} style={{ filter: "url(#goo)" }} aria-hidden>
          {ITEMS.map((it, i) => (
            <span key={it.id} data-over={over === i || undefined} className="goo-blob h-9 w-9 shrink-0 rounded-full bg-primary" />
          ))}
          {/* The same words, unseen, so the blob is as wide as the button. Already wide, it swells less sideways. */}
          <span data-over={over === SIGN_IN || undefined} className={`goo-blob inline-flex bg-primary text-transparent data-over:transform-[scale(1.3,1.55)]! ${PILL}`}>
            Sign in
          </span>
        </div>
        <ul className={`relative flex ${GAPS}`}>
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
          <li>
            <Link
              href="/login"
              data-over={over === SIGN_IN || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOver(SIGN_IN)}
              onPointerLeave={() => setOver(null)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOver(SIGN_IN)}
              onBlur={() => setOver(null)}
              className={`goo-button inline-flex bg-panel/80 text-ink hover:bg-primary hover:text-on-solid ${PILL}`}
            >
              Sign in
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
