"use client";

import type { TestQuestion } from "@/lib/tests/types";
import Link from "next/link";
import { useRef } from "react";
import CodeCard from "@/components/code-card";

interface Props {
  q: TestQuestion;
  index: number;
  total: number;
  chosen: number | undefined;
  onSelect: (optionIndex: number) => void;
  submitted: boolean;
  /** Text for the topic pill. */
  topicLabel?: string;
  flagged: boolean;
  onToggleFlag: () => void;
  /** After submitting, also highlight the correct option when the student was wrong. */
  revealCorrect: boolean;
  /** After submitting, show the explanation even when the student was wrong. */
  explainWrong: boolean;
  /** Wrong answers: where to review it in the lesson, and what that link points at. */
  review?: { href: string; where: string };
}

/** "Review this" under a wrong answer: opens the lesson on the section (and term) it covers. */
export function ReviewLink({ review }: { review: { href: string; where: string } }) {
  return (
    <Link
      href={review.href}
      className="mt-3 flex items-center gap-3 rounded-card border border-primary/25 bg-tint px-4 py-2.5 text-sm text-ink hover:border-primary/50 hover:bg-tint-active transition-colors"
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7M8 11h5" />
      </svg>
      <span className="min-w-0 flex-1">
        <span className="font-semibold text-primary">Review this</span>
        <span className="text-ink-muted [overflow-wrap:anywhere]"> · {review.where}</span>
      </span>
      <span aria-hidden className="shrink-0 text-primary">→</span>
    </Link>
  );
}

/** One exam question: header pills + flag, question, lettered options, review feedback. */
export default function QuestionCard({
  q,
  index,
  total,
  chosen,
  onSelect,
  submitted,
  topicLabel,
  flagged,
  onToggleFlag,
  revealCorrect,
  explainWrong,
  review,
}: Props) {
  const hasAnswered = chosen !== undefined;
  const isCorrect = hasAnswered && chosen === q.correct;
  // The options are a radio group (WAI-ARIA radio pattern): one tab stop for the group, arrow keys move
  // between options and pick them, and each option says whether it's checked.
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusIndex = hasAnswered ? chosen : 0;
  function onOptionKey(e: React.KeyboardEvent, oi: number) {
    const n = q.options.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (oi + 1) % n
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (oi - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    optionRefs.current[next]?.focus();
    if (!submitted) onSelect(next);
  }

  return (
    <div
      id={`q-${index}`}
      className={`scroll-mt-24 scroll-mb-44 lg:scroll-mb-6 rounded-[22px] border bg-panel transition-colors duration-300 ${
        submitted ? (isCorrect ? "border-success/40" : "border-danger/40") : "border-line"
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-line">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-tag bg-tint px-2.5 py-1 text-xs font-semibold text-primary">
            Question {index + 1} of {total}
          </span>
          {topicLabel && (
            <span className="max-w-full rounded-tag border border-line px-2.5 py-1 text-xs text-ink-muted capitalize break-words">
              {topicLabel}
            </span>
          )}
        </div>
        {submitted ? (
          <span
            className={`rounded-full border px-2 py-0.5 text-xs font-semibold uppercase ${
              isCorrect ? "bg-success-tint text-success border-success/40" : "bg-danger-tint text-danger border-danger/40"
            }`}
          >
            {isCorrect ? "Correct" : "Incorrect"}
          </span>
        ) : (
          <button
            type="button"
            onClick={onToggleFlag}
            aria-pressed={flagged}
            className={`flex items-center gap-1.5 text-sm transition-colors ${
              flagged ? "text-primary" : "text-ink-muted hover:text-ink"
            }`}
          >
            <span aria-hidden>{flagged ? "⚑" : "⚐"}</span>
            {flagged ? "Flagged" : "Flag"}
          </button>
        )}
      </div>

      <div className="px-4 sm:px-6 pt-5 pb-6">
        <h3 id={`q-${index}-text`} className="text-base sm:text-lg font-semibold text-ink leading-snug mb-5 [overflow-wrap:anywhere]">{q.question}</h3>

        {q.code && (
          <CodeCard code={q.code} size="xs" className="mb-5" />
        )}

        {/* Options — two columns on wide screens */}
        <div role="radiogroup" aria-labelledby={`q-${index}-text`} aria-disabled={submitted || undefined} className="grid gap-3 2xl:grid-cols-2">
          {q.options.map((opt, oi) => {
            const selected = oi === chosen;
            let row = "border-line bg-panel hover:bg-subtle hover:border-primary/40 cursor-pointer";
            let badge = "bg-tint text-primary";

            if (submitted) {
              if (selected && isCorrect) {
                row = "border-success/40 ring-2 ring-success/20 bg-success-tint cursor-default";
                badge = "bg-success text-on-solid";
              } else if (selected) {
                row = "border-danger/40 ring-2 ring-danger/20 bg-danger-tint cursor-default";
                badge = "bg-danger text-on-solid";
              } else if (revealCorrect && oi === q.correct) {
                row = "border-success/40 bg-panel cursor-default";
                badge = "bg-success-tint text-success";
              } else {
                row = "border-line bg-panel opacity-60 cursor-default";
              }
            } else if (selected) {
              row = "border-primary ring-[3px] ring-tint-active bg-panel cursor-pointer";
              badge = "bg-primary text-on-solid";
            }

            return (
              <button
                key={oi}
                ref={(el) => {
                  optionRefs.current[oi] = el;
                }}
                type="button"
                role="radio"
                aria-checked={selected}
                // After submitting the options stay reachable (so a screen reader user can review them)
                // but can't be changed.
                aria-disabled={submitted || undefined}
                tabIndex={oi === focusIndex ? 0 : -1}
                onClick={() => {
                  if (!submitted) onSelect(oi);
                }}
                onKeyDown={(e) => onOptionKey(e, oi)}
                className={`scroll-mb-44 lg:scroll-mb-6 relative overflow-hidden w-full flex items-center gap-3 sm:gap-4 rounded-control border px-3 sm:px-4 py-3.5 text-left transition-all duration-300 ${row}`}
              >
                {/* Selection fill sweeps in left → right */}
                <span
                  aria-hidden
                  className={`absolute inset-0 bg-tint-active origin-left transition-transform duration-300 ease-out ${
                    !submitted && selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <span
                  aria-hidden
                  className={`relative shrink-0 w-8 h-8 rounded-control flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${badge}`}
                >
                  {String.fromCharCode(65 + oi)}
                </span>
                <span className="relative min-w-0 text-sm text-ink whitespace-pre-line [overflow-wrap:anywhere]">{opt}</span>
                {/* After submitting, say in words what the colours show. */}
                {submitted && (selected || (revealCorrect && oi === q.correct)) && (
                  <span className="sr-only">
                    {selected ? (isCorrect ? " (your answer, correct)" : " (your answer, incorrect)") : " (correct answer)"}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Review feedback */}
        {submitted && (
          <div
            className={`mt-5 rounded-card px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere] ${
              isCorrect ? "bg-success-tint text-success" : "bg-danger-tint text-danger"
            }`}
          >
            <span className={`font-semibold mr-1 ${isCorrect ? "text-success" : "text-danger"}`}>
              {isCorrect ? "Correct." : "Incorrect."}
            </span>
            {isCorrect || explainWrong ? q.explanation : "Review this topic to find the right answer."}
          </div>
        )}
        {submitted && !isCorrect && review && <ReviewLink review={review} />}
      </div>
    </div>
  );
}
