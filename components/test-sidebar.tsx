"use client";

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
}

// Gentle eased scroll (the native smooth scroll moves too fast over long distances).
const HEADER_OFFSET = 96; // matches scroll-mt-24 under the sticky navbar
let cancelScroll: (() => void) | null = null;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = window.scrollY;
  const target = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  const distance = target - start;
  if (Math.abs(distance) < 2) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, target);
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
    window.scrollTo(0, start + distance * easeInOutCubic(t));
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  frame = requestAnimationFrame(step);
}

const CELL: Record<QuestionState, string> = {
  unanswered: "bg-gray-900/40 text-gray-300 border-white/10 hover:bg-gray-900/70 hover:border-white/20 hover:text-white",
  answered: "bg-orange-300 text-gray-950 border-orange-300/70 hover:bg-orange-200",
  correct: "bg-green-500/15 text-green-300 border-green-500/40 hover:border-green-400",
  incorrect: "bg-red-500/15 text-red-300 border-red-500/40 hover:border-red-400",
};

/** Sticky side panel for tests: progress, question navigator and submit / score. */
export default function TestSidebar({ states, submitted, canSubmit, onSubmit, score, flagged }: Props) {
  const total = states.length;
  const answered = states.filter((s) => s !== "unanswered").length;
  const pct = submitted && score !== undefined ? Math.round((score / total) * 100) : null;

  return (
    <div className="rounded-2xl border border-white/10 bg-gray-800/25 backdrop-blur-sm shadow-[0_6px_16px_-8px_rgba(249,115,22,0.10)] p-5 space-y-5">
      {submitted && pct !== null ? (
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Score</p>
          <p className="text-2xl font-bold text-white">
            {score}/{total}
            <span
              className={`text-base font-semibold ml-2 ${
                pct === 100 ? "text-green-400" : pct >= 80 ? "text-yellow-400" : "text-red-400"
              }`}
            >
              {pct}%
            </span>
          </p>
        </div>
      ) : (
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Progress</p>
            <p className="text-xs text-gray-400">
              {answered} / {total}
            </p>
          </div>
          <div className="h-1.5 bg-gray-700/60 rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-400/80 rounded-full transition-all duration-300"
              style={{ width: `${(answered / total) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Question navigator */}
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Questions</p>
        <div className="grid grid-cols-5 gap-1.5">
          {states.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollToId(`q-${i}`)}
              className={`relative h-9 rounded-lg border text-xs font-semibold transition-colors duration-300 ${CELL[s]}`}
              aria-label={`Go to question ${i + 1}${flagged?.has(i) ? " (flagged)" : ""}`}
            >
              {i + 1}
              {flagged?.has(i) && !submitted && (
                <span aria-hidden className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-orange-400 ring-2 ring-gray-950" />
              )}
            </button>
          ))}
        </div>
      </div>

      {submitted ? (
        <button
          type="button"
          onClick={() => scrollToId("results")}
          className="w-full rounded-full border border-white/15 bg-gray-700/50 hover:bg-gray-700/80 text-white text-sm font-semibold py-2.5 transition-colors"
        >
          View results ↓
        </button>
      ) : (
        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSubmit}
          className="w-full rounded-full bg-orange-400 hover:bg-orange-300 disabled:opacity-40 disabled:cursor-not-allowed text-gray-950 text-sm font-semibold py-2.5 transition-colors"
        >
          Submit Test
        </button>
      )}
    </div>
  );
}
