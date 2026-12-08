"use client";

import type { TestQuestion } from "@/lib/tests/types";

interface Props {
  q: TestQuestion;
  index: number;
  total: number;
  chosen: number | undefined;
  onSelect: (optionIndex: number) => void;
  submitted: boolean;
  /** Text for the topic pill. */
  topicLabel: string;
  flagged: boolean;
  onToggleFlag: () => void;
  /** After submitting, also highlight the correct option when the student was wrong. */
  revealCorrect: boolean;
  /** After submitting, show the explanation even when the student was wrong. */
  explainWrong: boolean;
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
}: Props) {
  const hasAnswered = chosen !== undefined;
  const isCorrect = hasAnswered && chosen === q.correct;

  return (
    <div
      id={`q-${index}`}
      className={`scroll-mt-24 rounded-card border bg-panel shadow-card transition-colors duration-300 ${
        submitted ? (isCorrect ? "border-success/40" : "border-danger/40") : "border-line"
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 border-b border-line">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-tag bg-tint px-2.5 py-1 text-xs font-semibold text-primary">
            Question {index + 1} of {total}
          </span>
          <span className="rounded-tag border border-line px-2.5 py-1 text-xs text-ink-muted capitalize">
            {topicLabel}
          </span>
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

      <div className="px-6 pt-5 pb-6">
        <h3 className="text-lg font-semibold text-ink leading-snug mb-5">{q.question}</h3>

        {q.code && (
          <pre className="mb-5 bg-subtle border border-line rounded-tag p-4 overflow-x-auto">
            <code className="text-xs text-ink font-mono leading-relaxed whitespace-pre">{q.code}</code>
          </pre>
        )}

        {/* Options */}
        <div className="space-y-3">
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
                type="button"
                onClick={() => onSelect(oi)}
                disabled={submitted}
                className={`relative overflow-hidden w-full flex items-center gap-4 rounded-control border px-4 py-3.5 text-left transition-all duration-300 ${row}`}
              >
                {/* Selection fill sweeps in left → right */}
                <span
                  aria-hidden
                  className={`absolute inset-0 bg-tint-active origin-left transition-transform duration-300 ease-out ${
                    !submitted && selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <span
                  className={`relative shrink-0 w-8 h-8 rounded-control flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${badge}`}
                >
                  {String.fromCharCode(65 + oi)}
                </span>
                <span className="relative text-sm text-ink">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Review feedback */}
        {submitted && (
          <div
            className={`mt-5 rounded-card px-4 py-3 text-sm leading-relaxed ${
              isCorrect ? "bg-success-tint text-success" : "bg-danger-tint text-danger"
            }`}
          >
            <span className={`font-semibold mr-1 ${isCorrect ? "text-success" : "text-danger"}`}>
              {isCorrect ? "Correct." : "Incorrect."}
            </span>
            {isCorrect || explainWrong ? q.explanation : "Review this topic to find the right answer."}
          </div>
        )}
      </div>
    </div>
  );
}
