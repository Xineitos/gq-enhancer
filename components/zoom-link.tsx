"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { scrollPanel } from "@/lib/scroller";

const ZOOM_MS = 480;

/**
 * A card link with a video-style zoom: the whole page ([data-zoom-root]) flies in towards the
 * centre of the clicked card, blurring and fading out, then the next page plays .zoom-enter so the
 * motion carries on. Ctrl/Cmd/middle clicks and reduced-motion users get a normal link.
 */
export default function ZoomLink({
  href,
  className = "",
  pop,
  children,
}: {
  href: string;
  className?: string;
  /** Grid position: the card pops in this many steps after the page lands (.tile-pop). */
  pop?: number;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      document.documentElement.style.overflow = "";
      const panel = scrollPanel();
      if (panel) {
        panel.style.overflow = "";
        panel.scrollLeft = 0; // the scaled-up page can nudge the panel sideways; put it back
      }
      document.documentElement.scrollLeft = 0;
    },
    []
  );

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = e.currentTarget;
    const root = card.closest<HTMLElement>("[data-zoom-root]");
    if (!root || typeof root.animate !== "function") return;
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;

    // Zoom towards the card's centre, measured inside the page wrapper.
    const r = root.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    root.style.transformOrigin = `${c.left + c.width / 2 - r.left}px ${c.top + c.height / 2 - r.top}px`;
    // No scrollbars while the page is scaled up.
    document.documentElement.style.overflow = "hidden";
    const panel = scrollPanel();
    if (panel) panel.style.overflow = "hidden";
    router.prefetch(href);
    root.animate(
      [
        { transform: "scale(1)", filter: "blur(0px)", opacity: 1 },
        { transform: "scale(1.6)", filter: "blur(1px)", opacity: 1, offset: 0.45 },
        { transform: "scale(3.4)", filter: "blur(8px)", opacity: 0 },
      ],
      { duration: ZOOM_MS, easing: "cubic-bezier(0.55, 0, 0.8, 0.2)", fill: "forwards" }
    );
    timer.current = setTimeout(() => router.push(href), ZOOM_MS - 60);
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={() => router.prefetch(href)}
      className={pop === undefined ? className : `${className} tile-pop`}
      style={pop === undefined ? undefined : { animationDelay: `${260 + pop * 90}ms` }}
    >
      {children}
    </Link>
  );
}
