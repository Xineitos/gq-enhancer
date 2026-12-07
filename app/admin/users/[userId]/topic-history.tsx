"use client";

import { useState } from "react";
import Collapsible from "@/components/collapsible";

interface QuestionResponse {
  question: string;
  chosen: number;
  correct: number;
  chosen_text: string;
  correct_text: string;
  explanation: string;
  reviewSlug: string;
}

export interface TopicResult {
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

export interface HistoryCourse {
  id: string;
  label: string;
  text: string;
  groups: {
    name: string;
    text: string;
    topics: { key: string; title: string; rows: TopicResult[] }[];
  }[];
}

export default function TopicHistory({ courses }: { courses: HistoryCourse[] }) {
  const [modal, setModal] = useState<{ row: TopicResult; title: string; text: string } | null>(null);

  if (courses.length === 0) return null;

  return (
    <>
      <section>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Full Topic Test History</h2>
        <div className="space-y-6">
          {courses.map((course) => {
            const courseCount = course.groups.reduce((n, g) => n + g.topics.reduce((m, t) => m + t.rows.length, 0), 0);
            return (
              <Collapsible
                key={course.id}
                defaultOpen
                headerClassName="px-1 py-2"
                title={<span className={`text-sm font-semibold ${course.text}`}>{course.label}</span>}
                meta={<span className="text-xs text-gray-500">{courseCount} tests</span>}
              >
                <div className="space-y-1">
                  {course.groups.map((group) => {
                    const groupCount = group.topics.reduce((m, t) => m + t.rows.length, 0);
                    return (
                      <Collapsible
                        key={group.name}
                        defaultOpen
                        headerClassName="pl-4 pr-1 py-2"
                        title={
                          <span className={`text-xs font-semibold uppercase tracking-wider ${group.text}`}>{group.name}</span>
                        }
                        meta={<span className="text-xs text-gray-600">{groupCount} tests</span>}
                      >
                        {group.topics.map((topic) => {
                          const bestP = Math.max(...topic.rows.map((r) => pct(r.score, r.total)));
                          return (
                            <Collapsible
                              key={topic.key}
                              className="border-t border-gray-800/50"
                              headerClassName="pl-8 pr-1 py-2 hover:bg-gray-800/30 transition-colors"
                              title={<span className="text-sm text-gray-200 capitalize">{topic.title}</span>}
                              meta={
                                <span className="flex items-center gap-4">
                                  <span className="text-xs text-gray-600">{topic.rows.length}x</span>
                                  <span className={`text-xs font-semibold ${scoreColor(bestP)}`}>Best {bestP}%</span>
                                </span>
                              }
                            >
                              {topic.rows.map((r) => {
                                const p = pct(r.score, r.total);
                                const hasDetail = !!r.question_responses && r.question_responses.length > 0;
                                return (
                                  <div
                                    key={r.id}
                                    onClick={() => hasDetail && setModal({ row: r, title: topic.title, text: group.text })}
                                    className={`flex items-center justify-between pl-16 pr-1 py-2 border-t border-gray-800/30 ${
                                      hasDetail ? "cursor-pointer hover:bg-gray-800/40 transition-colors" : ""
                                    }`}
                                  >
                                    <p className="text-xs text-gray-400">
                                      {formatDate(r.created_at)}
                                      {r.variant_index != null && (
                                        <span className="text-gray-600"> · Variant {String.fromCharCode(65 + r.variant_index)}</span>
                                      )}
                                      {hasDetail && <span className="text-gray-600"> · click for details</span>}
                                    </p>
                                    <span className={`text-xs font-bold ${scoreColor(p)}`}>
                                      {r.score}/{r.total} ({p}%)
                                    </span>
                                  </div>
                                );
                              })}
                            </Collapsible>
                          );
                        })}
                      </Collapsible>
                    );
                  })}
                </div>
              </Collapsible>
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
                <h3 className="text-base font-bold text-white capitalize">{modal.title}</h3>
                <p className={`text-xs mt-0.5 ${modal.text}`}>
                  {modal.row.subject.replace(/-/g, " ")}
                  {modal.row.variant_index != null && (
                    <span className="ml-2 text-gray-600">· Variant {String.fromCharCode(65 + modal.row.variant_index)}</span>
                  )}
                </p>
                <p className="text-xs text-gray-500 mt-1">{formatDateTime(modal.row.created_at)}</p>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${scoreColor(pct(modal.row.score, modal.row.total))}`}>
                  {modal.row.score}/{modal.row.total} ({pct(modal.row.score, modal.row.total)}%)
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
              {(modal.row.question_responses ?? []).map((qr, qi) => {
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
