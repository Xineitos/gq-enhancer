"use client";

import { scrollGap, scrollPanel, scrollToY, scrollTop, scrollYOf } from "@/lib/scroller";

import Link from "next/link";

/** State of each question for the navigator grid. */
export type QuestionState = "unanswered" | "answered" | "correct" | "incorrect";

interface Props {
  states: QuestionState[];
  submitted: boolean;
  canSubmit: boolean;
  onSubmit: () => void;
  /** Score shown once submitted. */
  score?: number;
  /** Questions the student flagged for review. */
  flagged?: Set<number>;
  /** Where "Finish review" goes once the test is submitted (closes the test). */
  finishHref?: string;
}

// Gentle eased scroll (the native smooth scroll moves too fast over long distances).
let cancelScroll: (() => void) | null = null;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = scrollTop();
  const target = scrollYOf(el) - scrollGap();
  const distance = target - start;
  if (Math.abs(distance) < 2) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    scrollToY(target);
    return;
  }

  cancelScroll?.();
  // Longer trips take a bit longer, within a calm range.
  const duration = Math.min(1400, Math.max(700, 550 + Math.abs(distance) * 0.35));
  let frame = 0;
  let startTime: number | null = null;

  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
    cancelScroll = null;
  };
  // If the user scrolls themselves, hand control back immediately.
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);
  cancelScroll = stop;

  const step = (now: number) => {
    if (startTime === null) startTime = now;
    const t = Math.min(1, (now - startTime) / duration);
    scrollToY(start + distance * easeInOutCubic(t));
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  frame = requestAnimationFrame(step);
}

/** The first wrong question below the one currently at the top of the screen (wraps to the first). */
export function nextMistake(mistakes: number[]): number {
  const panel = scrollPanel();
  const line = (panel ? panel.getBoundingClientRect().top : 0) + scrollGap() + 8;
  const next = mistakes.find((i) => (document.getElementById(`q-${i}`)?.getBoundingClientRect().top ?? 0) > line);
  return next ?? mistakes[0];
}

const CELL: Record<QuestionState, string> = {
  unanswered: "bg-subtle text-ink border-line hover:border-primary/40",
  answered: "bg-primary text-on-solid border-primary/30 hover:bg-primary-hover",
  correct: "bg-success-tint text-success border-success/40 hover:border-success/40",
  incorrect: "bg-danger-tint text-danger border-danger/40 hover:border-danger/40",
};

/**
 * Compact question navigator for narrow screens (the side panel only shows from lg up): one row of
 * numbered buttons that scrolls sideways, same colours and flag dot as the side panel's grid.
 */
export function QuestionStrip({ states, flagged, submitted }: { states: QuestionState[]; flagged?: Set<number>; submitted: boolean }) {
  return (
    <nav aria-label="Questions" className="-mx-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
      <ol className="flex gap-1.5 px-1 py-1 w-max">
        {states.map((s, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => scrollToId(`q-${i}`)}
              className={`relative w-8 h-8 rounded-control border text-xs font-semibold transition-colors duration-300 ${CELL[s]}`}
              aria-label={`Go to question ${i + 1}, ${s === "unanswered" ? "not answered" : s}${flagged?.has(i) && !submitted ? ", flagged" : ""}`}
            >
              {i + 1}
              {flagged?.has(i) && !submitted && (
                <span aria-hidden className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-panel" />
              )}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Sticky side panel for tests: progress, question navigator and submit / score. */
export default function TestSidebar({ states, submitted, canSubmit, onSubmit, score, flagged, finishHref }: Props) {
  const total = states.length;
  const answered = states.filter((s) => s !== "unanswered").length;
  const pct = submitted && score !== undefined ? Math.round((score / total) * 100) : null;
  const mistakes = states.flatMap((s, i) => (s === "incorrect" ? [i] : []));

  return (
    <div className="rounded-[22px] border border-line bg-panel p-5 space-y-5">
      {submitted && pct !== null ? (
        <div>
          <p className="text-xs text-ink-muted uppercase tracking-wide mb-1">Score</p>
          <p className="text-2xl font-bold text-ink">
            {score}/{total}
            <span
              className={`text-base font-semibold ml-2 ${
                pct === 100 ? "text-perfect" : pct >= 80 ? "text-success" : pct >= 60 ? "text-warning" : "text-danger"
              }`}
            >
              {pct}%
            </span>
          </p>
        </div>
      ) : (
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-[13px] font-semibold text-ink">Progress</p>
            <p className="text-xs text-ink-muted">
              {answered} / {total}
            </p>
          </div>
          <div className="h-1.5 bg-tint rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${(answered / total) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Question navigator */}
      <div>
        <p className="text-[13px] font-semibold text-ink mb-2">Questions</p>
        <div className="grid grid-cols-5 gap-1.5">
          {states.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollToId(`q-${i}`)}
              className={`relative h-9 rounded-control border text-xs font-semibold transition-colors duration-300 ${CELL[s]}`}
              aria-label={`Go to question ${i + 1}${flagged?.has(i) ? " (flagged)" : ""}`}
            >
              {i + 1}
              {flagged?.has(i) && !submitted && (
                <span aria-hidden className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-line" />
              )}
            </button>
          ))}
        </div>
      </div>

      {submitted ? (
        <div className="space-y-2">
          {mistakes.length > 0 && (
            <button
              type="button"
              onClick={() => scrollToId(`q-${nextMistake(mistakes)}`)}
              className="w-full rounded-control bg-primary hover:bg-primary-hover text-on-solid text-sm font-semibold h-[39px] transition-colors"
            >
              Next mistake ↓ <span className="font-normal opacity-70">({mistakes.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollToId("results")}
            className="w-full rounded-control bg-panel border border-line hover:bg-subtle text-ink text-sm font-semibold h-[39px] transition-colors"
          >
            Summary ↑
          </button>
          {finishHref && (
            <Link
              href={finishHref}
              className="flex items-center justify-center w-full rounded-control border border-line text-ink-muted hover:text-ink hover:bg-subtle text-sm font-semibold h-[39px] transition-colors"
            >
              Finish review
            </Link>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSubmit}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-tag text-sm font-medium w-full bg-primary hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed text-on-solid transition-colors"
        >
          Submit test
        </button>
      )}
    </div>
  );
}
