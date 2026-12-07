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
      className={`scroll-mt-24 rounded-2xl border bg-gray-800/25 backdrop-blur-sm shadow-[0_6px_16px_-8px_rgba(249,115,22,0.10)] transition-colors duration-300 ${
        submitted ? (isCorrect ? "border-green-500/30" : "border-red-500/30") : "border-white/10"
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gray-700/60 px-3 py-1 text-xs font-semibold text-gray-100">
            Question {index + 1} of {total}
          </span>
          <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-gray-300 capitalize">
            {topicLabel}
          </span>
        </div>
        {submitted ? (
          <span className={`text-xs font-semibold ${isCorrect ? "text-green-400" : "text-red-400"}`}>
            {isCorrect ? "Correct" : "Incorrect"}
          </span>
        ) : (
          <button
            type="button"
            onClick={onToggleFlag}
            aria-pressed={flagged}
            className={`flex items-center gap-1.5 text-sm transition-colors ${
              flagged ? "text-orange-300" : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <span aria-hidden>{flagged ? "⚑" : "⚐"}</span>
            {flagged ? "Flagged" : "Flag"}
          </button>
        )}
      </div>

      <div className="px-6 pt-5 pb-6">
        <h3 className="text-lg font-semibold text-white leading-snug mb-5">{q.question}</h3>

        {q.code && (
          <pre className="mb-5 bg-gray-950/80 border border-white/10 rounded-xl p-4 overflow-x-auto">
            <code className="text-xs text-gray-100 font-mono leading-relaxed whitespace-pre">{q.code}</code>
          </pre>
        )}

        {/* Options */}
        <div className="space-y-3">
          {q.options.map((opt, oi) => {
            const selected = oi === chosen;
            let row = "border-white/10 bg-gray-900/40 hover:bg-gray-900/70 hover:border-white/20 cursor-pointer";
            let badge = "bg-gray-700/60 text-gray-300";

            if (submitted) {
              if (selected && isCorrect) {
                row = "border-green-500/60 ring-2 ring-green-500/20 bg-gray-900/60 cursor-default";
                badge = "bg-green-400 text-gray-950";
              } else if (selected) {
                row = "border-red-500/60 ring-2 ring-red-500/20 bg-gray-900/60 cursor-default";
                badge = "bg-red-400 text-gray-950";
              } else if (revealCorrect && oi === q.correct) {
                row = "border-green-500/50 bg-gray-900/40 cursor-default";
                badge = "bg-green-500/25 text-green-300";
              } else {
                row = "border-white/5 bg-gray-900/20 opacity-50 cursor-default";
              }
            } else if (selected) {
              row = "border-orange-300/70 ring-2 ring-orange-300/25 bg-gray-900/70 cursor-pointer";
              badge = "bg-orange-300 text-gray-950";
            }

            return (
              <button
                key={oi}
                type="button"
                onClick={() => onSelect(oi)}
                disabled={submitted}
                className={`relative overflow-hidden w-full flex items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${row}`}
              >
                {/* Selection fill sweeps in left → right */}
                <span
                  aria-hidden
                  className={`absolute inset-0 bg-orange-500/10 origin-left transition-transform duration-300 ease-out ${
                    !submitted && selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <span
                  className={`relative shrink-0 w-8 h-8 rounded-md flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${badge}`}
                >
                  {String.fromCharCode(65 + oi)}
                </span>
                <span className="relative text-sm text-gray-100">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Review feedback */}
        {submitted && (
          <div
            className={`mt-5 rounded-xl px-4 py-3 text-sm leading-relaxed ${
              isCorrect ? "bg-green-500/10 text-green-200" : "bg-red-500/10 text-red-200"
            }`}
          >
            <span className={`font-semibold mr-1 ${isCorrect ? "text-green-400" : "text-red-400"}`}>
              {isCorrect ? "Correct." : "Incorrect."}
            </span>
            {isCorrect || explainWrong ? q.explanation : "Review this topic to find the right answer."}
          </div>
        )}
      </div>
    </div>
  );
}
