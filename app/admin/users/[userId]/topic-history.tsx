"use client";

import { useState } from "react";

interface QuestionResponse {
  question: string;
  chosen: number;
  correct: number;
  chosen_text: string;
  correct_text: string;
  explanation: string;
  reviewSlug: string;
}

interface TopicResult {
  id: string;
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  variant_index: number | null;
  question_responses: QuestionResponse[] | null;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p >= 80) return "text-green-400";
  if (p >= 60) return "text-yellow-400";
  return "text-red-400";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function TopicHistory({ results }: { results: TopicResult[] }) {
  const [modal, setModal] = useState<TopicResult | null>(null);

  if (results.length === 0) return null;

  return (
    <>
      <section>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Full Topic Test History</h2>
        <div className="rounded-2xl border border-gray-800 overflow-hidden">
          {results.map((r, i) => {
            const p = pct(r.score, r.total);
            const hasDetail = r.question_responses && r.question_responses.length > 0;
            return (
              <div
                key={r.id}
                onClick={() => hasDetail && setModal(r)}
                className={`flex items-center justify-between px-5 py-3 ${i < results.length - 1 ? "border-b border-gray-800" : ""} ${hasDetail ? "cursor-pointer hover:bg-gray-800/40 transition-colors" : ""}`}
              >
                <div>
                  <p className="text-sm text-white capitalize">{r.topic_slug.replace(/-/g, " ")}</p>
                  <p className={`text-xs capitalize ${r.subject === "javascript" ? "text-yellow-400" : "text-cyan-400"}`}>
                    {r.subject} · {formatDate(r.created_at)}
                    {hasDetail && <span className="text-gray-600 ml-2">· click for details</span>}
                  </p>
                </div>
                <span className={`text-sm font-bold ${scoreColor(p)}`}>{r.score}/{r.total} ({p}%)</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setModal(null)}
        >
          <div
            className="relative bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-start justify-between px-6 py-5 border-b border-gray-800 flex-shrink-0">
              <div>
                <h3 className="text-base font-bold text-white capitalize">
                  {modal.topic_slug.replace(/-/g, " ")}
                </h3>
                <p className={`text-xs capitalize mt-0.5 ${modal.subject === "javascript" ? "text-yellow-400" : "text-cyan-400"}`}>
                  {modal.subject}
                  {modal.variant_index != null && (
                    <span className="ml-2 text-gray-600">· Variant {String.fromCharCode(65 + modal.variant_index)}</span>
                  )}
                </p>
                <p className="text-xs text-gray-500 mt-1">{formatDateTime(modal.created_at)}</p>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${scoreColor(pct(modal.score, modal.total))}`}>
                  {modal.score}/{modal.total} ({pct(modal.score, modal.total)}%)
                </p>
                <button
                  onClick={() => setModal(null)}
                  className="text-xs text-gray-600 hover:text-gray-400 mt-1 transition-colors"
                >
                  Close ✕
                </button>
              </div>
            </div>

            {/* Question list */}
            <div className="overflow-y-auto px-6 py-4 space-y-4">
              {(modal.question_responses ?? []).map((qr, qi) => {
                const isCorrect = qr.chosen === qr.correct;
                return (
                  <div
                    key={qi}
                    className={`rounded-xl border p-4 ${isCorrect ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5"}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`flex-shrink-0 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${isCorrect ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                        {isCorrect ? "✓" : "✗"}
                      </span>
                      <div className="flex-1 min-w-0 space-y-2">
                        <p className="text-sm text-white leading-relaxed">{qr.question}</p>

                        {isCorrect ? (
                          <p className="text-xs text-green-300">
                            <span className="text-green-500 font-semibold">Correct: </span>
                            {qr.correct_text}
                          </p>
                        ) : (
                          <div className="space-y-1">
                            <p className="text-xs text-red-300">
                              <span className="text-red-400 font-semibold">Their answer: </span>
                              {qr.chosen_text}
                            </p>
                            <p className="text-xs text-green-300">
                              <span className="text-green-400 font-semibold">Correct answer: </span>
                              {qr.correct_text}
                            </p>
                          </div>
                        )}

                        <p className="text-xs text-gray-500 leading-relaxed">{qr.explanation}</p>
                        <p className="text-xs text-gray-700">Topic: {qr.reviewSlug.replace(/-/g, " ")}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
