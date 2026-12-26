"use client";

import { useEffect, useState } from "react";
import { ReviewLink } from "@/components/question-card";
import { getMyAttempt, type AttemptResult } from "@/lib/pools/attempt-review";
import { reviewHref, reviewWhere } from "@/lib/lessons/review-href";

const tone = (p: number) => (p === 100 ? "text-perfect" : p >= 80 ? "text-success" : p >= 60 ? "text-warning" : "text-danger");
const letter = (i: number) => String.fromCharCode(65 + i);

/**
 * Profile Test history: one of the student's past attempts, question by question, with "Review this"
 * on every wrong answer. Topic tests show the right answer and explanation (as their results screen
 * did); master tests only show right / wrong, so the right answers stay hidden.
 */
export default function AttemptModal({
  attempt,
  onClose,
}: {
  attempt: { id: string; kind: "Topic" | "Master"; title: string; sub: string; score: number; total: number; at: string };
  onClose: () => void;
}) {
  const [data, setData] = useState<AttemptResult | null>(null);
  const [onlyWrong, setOnlyWrong] = useState(false);

  useEffect(() => {
    let live = true;
    getMyAttempt(attempt.kind, attempt.id).then((r) => live && setData(r), () => live && setData({ ok: false, message: "Could not load the test" }));
    return () => {
      live = false;
    };
  }, [attempt.id, attempt.kind]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const p = Math.round((attempt.score / Math.max(1, attempt.total)) * 100);
  const questions = data?.ok ? data.questions.map((q, i) => ({ q, i })).filter(({ q }) => !onlyWrong || !q.isCorrect) : [];
  const wrong = data?.ok ? data.questions.filter((q) => !q.isCorrect).length : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-ink/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${attempt.title} answers`}
        className="tile-pop w-full max-w-3xl max-h-[88vh] flex flex-col rounded-[22px] border border-line bg-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 sm:gap-4 px-4 sm:px-6 pt-5 pb-4 border-b border-line">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-ink break-words sm:truncate" title={attempt.title}>{attempt.title}</p>
            <p className="text-[12px] text-ink-muted break-words sm:truncate">
              {attempt.sub} · {new Date(attempt.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <p className={`text-[15px] font-bold tabular-nums text-right ${tone(p)}`}>
              {attempt.score}/{attempt.total} <span className="block sm:inline font-normal text-ink-soft">({p}%)</span>
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-8 h-8 shrink-0 rounded-full border border-line inline-flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
            >
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden>
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-4 sm:px-6 py-5 space-y-3">
          {!data ? (
            <p className="text-[13px] text-ink-muted">Loading answers…</p>
          ) : !data.ok ? (
            <p className="text-[13px] text-ink-muted">{data.message}</p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] text-ink-muted">
                  {wrong === 0 ? "Every answer was right." : `${wrong} wrong — each one links to the part of the lesson it covers.`}
                  {data.master && " Master tests don't show the right answers."}
                </p>
                {wrong > 0 && (
                  <div className="inline-flex rounded-full bg-tint p-0.5 text-[12px]" role="tablist" aria-label="Which questions">
                    {[false, true].map((w) => (
                      <button
                        key={String(w)}
                        type="button"
                        role="tab"
                        aria-selected={onlyWrong === w}
                        onClick={() => setOnlyWrong(w)}
                        className={`h-7 px-3 rounded-full transition-colors ${onlyWrong === w ? "bg-panel text-ink font-semibold shadow-sm" : "text-ink-muted hover:text-ink"}`}
                      >
                        {w ? "Wrong only" : "All"}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {questions.map(({ q, i }) => (
                <div key={i} className={`rounded-card border p-3 sm:p-4 ${q.isCorrect ? "border-success/30" : "border-danger/35"}`}>
                  <div className="flex items-start gap-3">
                    <span
                      className={`shrink-0 mt-0.5 w-6 h-6 rounded-full inline-flex items-center justify-center text-[11px] font-bold ${
                        q.isCorrect ? "bg-success-tint text-success" : "bg-danger-tint text-danger"
                      }`}
                      aria-label={q.isCorrect ? "Correct" : "Incorrect"}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1 space-y-2">
                      {q.topicTitle && <p className="text-[11px] text-ink-soft capitalize">{q.topicTitle}</p>}
                      <p className="text-[14px] text-ink leading-relaxed whitespace-pre-line [overflow-wrap:anywhere]">{q.question}</p>
                      <div className="space-y-1 text-[13px] [overflow-wrap:anywhere]">
                        <p className={q.isCorrect ? "text-success" : "text-danger"}>
                          <span className="font-semibold">Your answer: </span>
                          {q.options[q.chosen] != null ? `${letter(q.chosen)}. ${q.options[q.chosen]}` : "—"}
                        </p>
                        {!q.isCorrect && q.correct != null && (
                          <p className="text-success">
                            <span className="font-semibold">Correct answer: </span>
                            {letter(q.correct)}. {q.options[q.correct]}
                          </p>
                        )}
                      </div>
                      {q.explanation && <p className="text-[12px] text-ink-muted leading-relaxed [overflow-wrap:anywhere]">{q.explanation}</p>}
                      {!q.isCorrect && q.review && (
                        <ReviewLink review={{ href: reviewHref(q.review), where: reviewWhere(q.review, data.master ? q.topicTitle : undefined) }} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
