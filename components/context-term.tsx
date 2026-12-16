"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { ConceptExtra } from "@/lib/lessons/extras";
import { Inline, Rich } from "@/components/rich-text";

type ContextItem = NonNullable<ConceptExtra["context"]>[number];

/** Asks "Need more context?" (components/lesson-steps.tsx) to open entry `detail` and scroll to it. */
export const OPEN_CONTEXT_EVENT = "lesson-context-open";
// Only one pop-over open at a time: opening one tells the others to close.
const CLOSE_OTHERS_EVENT = "lesson-term-opened";

const WIDTH = 380;
const GAP = 8;

/**
 * A "Need more context?" term where it appears in the lesson text: underlined, and a click opens the
 * explanation in a small pop-over beside the word, so the student doesn't have to scroll away mid-read.
 */
export default function ContextTerm({ item, index, children }: { item: ContextItem; index: number; children: ReactNode }) {
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number; maxHeight: number; above: boolean } | null>(null);

  // Place the pop-over under the word (or above it when there's more room there), inside the screen.
  const place = () => {
    const r = btn.current?.getBoundingClientRect();
    if (!r) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(WIDTH, vw - 24);
    const left = Math.min(Math.max(12, r.left + r.width / 2 - width / 2), vw - width - 12);
    const below = vh - r.bottom - GAP - 12;
    const aboveRoom = r.top - GAP - 12;
    const above = below < 260 && aboveRoom > below;
    setPos({ left, top: above ? r.top - GAP : r.bottom + GAP, maxHeight: Math.max(160, above ? aboveRoom : below), above });
  };

  useLayoutEffect(() => {
    if (open) place();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    // Scrolling the page closes it (it would drift off its word); scrolling inside it doesn't.
    const onScroll = (e: Event) => {
      if (!panel.current?.contains(e.target as Node)) setOpen(false);
    };
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", place);
    window.addEventListener(CLOSE_OTHERS_EVENT, onOther);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", place);
      window.removeEventListener(CLOSE_OTHERS_EVENT, onOther);
    };
  }, [open, id]);

  const toggle = () => {
    if (!open) window.dispatchEvent(new CustomEvent(CLOSE_OTHERS_EVENT, { detail: id }));
    setOpen(!open);
  };

  const showFull = () => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent(OPEN_CONTEXT_EVENT, { detail: index }));
  };

  return (
    <>
      <button
        ref={btn}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={open ? `${id}-panel` : undefined}
        title="What does this mean?"
        // A soft grey highlight marks the word as clickable; it darkens on hover and while open.
        className={`inline m-0 px-1 py-px -mx-px border-0 font-[inherit] text-inherit text-left cursor-pointer rounded-[5px] [box-decoration-break:clone] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
          open ? "bg-ink/20" : "bg-ink/10 hover:bg-ink/[0.16]"
        }`}
      >
        {children}
      </button>
      {open &&
        createPortal(
          <div
            ref={panel}
            id={`${id}-panel`}
            role="dialog"
            aria-label={item.term.replace(/`/g, "")}
            style={{
              position: "fixed",
              left: pos?.left ?? -9999,
              top: pos?.top ?? 0,
              width: Math.min(WIDTH, typeof window === "undefined" ? WIDTH : window.innerWidth - 24),
              maxHeight: pos?.maxHeight,
              transform: pos?.above ? "translateY(-100%)" : undefined,
            }}
            className="z-50 overflow-y-auto overscroll-contain rounded-[18px] border border-line bg-panel shadow-xl lesson-pop"
          >
            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[14px] font-semibold text-ink">
                  <Inline text={item.term} />
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="-mr-1 -mt-0.5 w-7 h-7 shrink-0 rounded-full inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
                >
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden>
                    <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <Rich text={item.explain} />
              {item.analogy && (
                <div className="rounded-control border border-warning/25 bg-warning-tint px-3.5 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-warning mb-1">In real life</p>
                  <Rich text={item.analogy} />
                </div>
              )}
              {item.example && (
                <div className="rounded-control border border-line bg-subtle px-3.5 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-1">Example</p>
                  <Rich text={item.example} />
                </div>
              )}
              <button
                type="button"
                onClick={showFull}
                className="w-full h-9 rounded-full border border-line text-[12px] font-medium text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
              >
                {item.code ? "See the code example below ↓" : "Show in Need more context ↓"}
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
