// On large screens (signed in) the page content scrolls inside #app-scroll — a panel lined up with
// the sidebar card — instead of the window. These helpers scroll whichever one is in use.

/** The element that scrolls the page content, or null when the window does. */
export function scrollPanel(): HTMLElement | null {
  const el = typeof document === "undefined" ? null : document.getElementById("app-scroll");
  if (!el) return null;
  const overflow = getComputedStyle(el).overflowY;
  return overflow === "auto" || overflow === "scroll" ? el : null;
}

export function scrollTop(): number {
  return scrollPanel()?.scrollTop ?? window.scrollY;
}

export function scrollToY(y: number, smooth = false) {
  const panel = scrollPanel();
  (panel ?? window).scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
}

/** Where an element sits in scroll coordinates (the value to scroll to so it's at the top). */
export function scrollYOf(el: Element): number {
  const panel = scrollPanel();
  const top = el.getBoundingClientRect().top;
  return panel ? top - panel.getBoundingClientRect().top + panel.scrollTop : top + window.scrollY;
}

/** Space to leave above a scroll target: the sticky top bar when the window scrolls, a small gap otherwise. */
export function scrollGap(): number {
  return scrollPanel() ? 16 : 96;
}
