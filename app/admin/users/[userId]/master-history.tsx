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

interface MasterResult {
  id: string;
  subject: string;
  score: number;
  total: number;
  created_at: string;
  variant_index: number | null;
  missed_topics: string[] | null;
  topic_scores: Record<string, { correct: number; total: number }> | null;
  question_responses: QuestionResponse[] | null;
  /** Display name worked out on the server from test_key, e.g. "JavaScript Master · UI Engineer" */
  label?: string;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p >= 80) return "text-success";
  if (p >= 60) return "text-warning";
  return "text-danger";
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

export default function MasterHistory({ results }: { results: MasterResult[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (results.length === 0) return null;

  return (
    <section>
      <h2 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-4">Master Tests</h2>
      <div>
        {results.map((r, i) => {
          const p = pct(r.score, r.total);
          // Domain master tests carry a server-built label; the rest are the original fixed master tests.
          const label =
            r.label ??
            (r.subject === "combined" ? "Full GQ Master" : r.subject === "javascript" ? "JavaScript Master" : r.subject === "react" ? "React Master" : "Master test");
          const missed: string[] = r.missed_topics ?? [];
          const scores = r.topic_scores ?? {};
          const isOpen = expanded === r.id;

          return (
            <div key={r.id} className={i < results.length - 1 ? "border-b border-line" : ""}>
              {/* Row header — clickable */}
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpanded(isOpen ? null : r.id)}
                className="w-full flex items-center justify-between px-1 py-3.5 text-left cursor-pointer"
              >
                <div>
                  <p className="text-sm text-ink">{label}</p>
                  <p className="text-xs text-ink-soft">
                  {formatDateTime(r.created_at)}
                </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-bold ${scoreColor(p)}`}>{r.score}/{r.total} ({p}%)</span>
                  <span className={`text-ink-soft text-xs transition-transform duration-300 ease-in-out ${isOpen ? "rotate-90" : ""}`}>▶</span>
                </div>
              </button>

              {/* Expanded detail — smooth height + fade (grid-rows 0fr → 1fr) */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
                aria-hidden={!isOpen}
              >
                <div className="overflow-hidden">
                <div className="px-1 pt-2 pb-5 space-y-5">

                  {/* Per-topic scores */}
                  {Object.keys(scores).length > 0 && (
                    <div>
                      <p className="text-xs text-ink-muted uppercase tracking-wide mb-3">Questions per Topic</p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {Object.entries(scores).map(([slug, { correct, total: t }]) => {
                          const tp = pct(correct, t);
                          return (
                            <div key={slug} className="flex items-center justify-between bg-panel rounded-card px-3 py-2">
                              <span className="text-xs text-ink-muted truncate mr-2">{slug.replace(/-/g, " ")}</span>
                              <span className={`text-xs font-bold flex-shrink-0 ${scoreColor(tp)}`}>{correct}/{t}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Missed topics */}
                  {missed.length > 0 && (
                    <div>
                      <p className="text-xs text-ink-muted uppercase tracking-wide mb-3">Topics Missed ({missed.length})</p>
                      <div className="flex flex-wrap gap-2">
                        {missed.map((slug) => (
                          <span key={slug} className="text-xs px-3 py-1.5 rounded-control bg-danger-tint text-danger border border-danger/40">
                            {slug.replace(/-/g, " ")}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Per-question breakdown */}
                  {r.question_responses && r.question_responses.length > 0 && (
                    <div>
                      <p className="text-xs text-ink-muted uppercase tracking-wide mb-3">Question Breakdown</p>
                      <div className="space-y-3">
                        {r.question_responses.map((qr, qi) => {
                          const isCorrect = qr.chosen === qr.correct;
                          return (
                            <div
                              key={qi}
                              className={`rounded-card border p-4 ${isCorrect ? "border-success/40 bg-success-tint" : "border-danger/40 bg-danger-tint"}`}
                            >
                              <div className="flex items-start gap-3">
                                <span className={`flex-shrink-0 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${isCorrect ? "bg-success-tint text-success" : "bg-danger-tint text-danger"}`}>
                                  {isCorrect ? "✓" : "✗"}
                                </span>
                                <div className="flex-1 min-w-0 space-y-1.5">
                                  <p className="text-sm text-ink leading-relaxed">{qr.question}</p>
                                  {isCorrect ? (
                                    <p className="text-xs text-success">
                                      <span className="text-success font-semibold">Correct: </span>
                                      {qr.correct_text}
                                    </p>
                                  ) : (
                                    <div className="space-y-1">
                                      <p className="text-xs text-danger">
                                        <span className="text-danger font-semibold">Their answer: </span>
                                        {qr.chosen_text}
                                      </p>
                                      <p className="text-xs text-success">
                                        <span className="text-success font-semibold">Correct answer: </span>
                                        {qr.correct_text}
                                      </p>
                                    </div>
                                  )}
                                  <p className="text-xs text-ink-muted leading-relaxed">{qr.explanation}</p>
                                  <p className="text-xs text-ink-soft">Topic: {qr.reviewSlug.replace(/-/g, " ")}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {missed.length === 0 && Object.keys(scores).length === 0 && (!r.question_responses || r.question_responses.length === 0) && (
                    <p className="text-xs text-ink-soft">No detailed breakdown available for this attempt.</p>
                  )}
                </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
