"use client";

import { useState } from "react";
import Collapsible from "@/components/collapsible";
import ActivityDetails, { activityFlags, activityRecorded } from "@/components/admin/activity-details";
import type { TestActivity } from "@/lib/pools/activity";
import AreaDrill from "@/components/area-drill";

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
  /** What the browser recorded while the test was answered (migration 022) */
  activity?: Partial<TestActivity> | null;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function shortDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function scoreColor(p: number) {
  if (p === 100) return "text-perfect";
  if (p >= 80) return "text-success";
  if (p >= 60) return "text-warning";
  return "text-danger";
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

export default function TopicHistory({ courses, activityTracked = true, openId }: { courses: HistoryCourse[]; activityTracked?: boolean; openId?: string }) {
  // A link from the admin Overview (?test=<id>) opens that attempt's pop-up straight away.
  const [modal, setModal] = useState<{ row: TopicResult; title: string; text: string } | null>(() => {
    if (!openId) return null;
    for (const c of courses)
      for (const g of c.groups)
        for (const tp of g.topics) {
          const row = tp.rows.find((r) => r.id === openId);
          if (row) return { row, title: tp.title, text: g.text };
        }
    return null;
  });

  if (courses.length === 0) return null;

  return (
    <>
      <section>
        <h2 className="text-[15px] font-semibold text-ink mb-3">Full topic test history</h2>
        <div className="space-y-6">
          {courses.map((course) => {
            const courseCount = course.groups.reduce((n, g) => n + g.topics.reduce((m, t) => m + t.rows.length, 0), 0);
            return (
              <Collapsible
                key={course.id}
                defaultOpen
                headerClassName="px-1 py-2"
                title={<span className={`text-sm font-semibold ${course.text}`}>{course.label}</span>}
                meta={<span className="text-xs text-ink-muted">{courseCount} tests</span>}
              >
                <AreaDrill
                  areas={course.groups.map((group) => {
                    const groupCount = group.topics.reduce((m, t) => m + t.rows.length, 0);
                    const scores = group.topics.flatMap((tp) => tp.rows.map((r) => pct(r.score, r.total)));
                    return {
                      key: group.name,
                      name: group.name,
                      text: group.text,
                      meta: `${groupCount} tests · ${group.topics.length} topic${group.topics.length === 1 ? "" : "s"}`,
                      bar: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
                      content: (
                        <div className="pop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2">
                          {group.topics.map((topic) => {
                            const bestP = Math.max(...topic.rows.map((r) => pct(r.score, r.total)));
                            return (
                              <div key={topic.key} className="rounded-[14px] border border-line bg-panel px-3.5 pt-2.5 pb-3">
                                <div className="flex items-center justify-between gap-3">
                                  <span className="min-w-0 [overflow-wrap:anywhere] sm:truncate text-[13px] font-semibold text-ink" title={topic.title}>{topic.title}</span>
                                  <span className={`shrink-0 text-[14px] font-bold tabular-nums ${scoreColor(bestP)}`}>{bestP}%</span>
                                </div>
                                <p className="mt-0.5 text-[11px] text-ink-muted">
                                  {topic.rows.length} attempt{topic.rows.length === 1 ? "" : "s"} · best score
                                </p>
                                {/* Every attempt, newest first; ones with saved answers open the question breakdown. */}
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                  {topic.rows.map((r) => {
                                    const p = pct(r.score, r.total);
                                    // Clickable when there's a question breakdown or recorded activity to show.
                                    const hasDetail = (!!r.question_responses && r.question_responses.length > 0) || activityRecorded(r.activity);
                                    const flags = activityFlags(r.activity);
                                    const tone = p === 100 ? "border-perfect/30 bg-perfect-tint" : p >= 80 ? "border-success/30 bg-success-tint" : p >= 60 ? "border-warning/30 bg-warning-tint" : "border-danger/25 bg-danger-tint";
                                    const label = (
                                      <>
                                        <span className="text-ink-muted">{shortDate(r.created_at)}</span>
                                        <span className={`font-semibold tabular-nums ${scoreColor(p)}`}>
                                          {r.score}/{r.total}
                                        </span>
                                        {flags > 0 && (
                                          <span title={`${flags} activity flag${flags === 1 ? "" : "s"} — see Details`} className="rounded-full bg-danger text-on-solid px-1 text-[10px] font-bold leading-4 tabular-nums">
                                            {flags}
                                          </span>
                                        )}
                                      </>
                                    );
                                    return hasDetail ? (
                                      <button
                                        key={r.id}
                                        type="button"
                                        onClick={() => setModal({ row: r, title: topic.title, text: group.text })}
                                        title={`${formatDate(r.created_at)} · ${p}% — click for details and the question breakdown`}
                                        className={`inline-flex items-center gap-1.5 h-6 px-2 rounded-full border text-[11px] hover:brightness-95 transition outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${tone}`}
                                      >
                                        {label}
                                      </button>
                                    ) : (
                                      <span key={r.id} title={`${formatDate(r.created_at)} · ${p}%`} className={`inline-flex items-center gap-1.5 h-6 px-2 rounded-full border text-[11px] ${tone}`}>
                                        {label}
                                      </span>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ),
                    };
                  })}
                />
              </Collapsible>
            );
          })}
        </div>
      </section>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
          onClick={() => setModal(null)}
        >
          <div
            className="relative bg-panel border border-line rounded-card w-full max-w-2xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-line flex-shrink-0">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-ink capitalize [overflow-wrap:anywhere]">{modal.title}</h3>
                <p className={`text-xs mt-0.5 ${modal.text}`}>
                  {modal.row.subject.replace(/-/g, " ")}
                </p>
                <p className="text-xs text-ink-muted mt-1">{formatDateTime(modal.row.created_at)}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className={`text-base sm:text-lg font-bold ${scoreColor(pct(modal.row.score, modal.row.total))}`}>
                  {modal.row.score}/{modal.row.total} ({pct(modal.row.score, modal.row.total)}%)
                </p>
                <button
                  onClick={() => setModal(null)}
                  className="text-xs text-ink-soft hover:text-ink-muted mt-1 transition-colors"
                >
                  Close ✕
                </button>
              </div>
            </div>

            {/* Details (recorded activity), then the question list */}
            <div className="overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
              <div className="rounded-[16px] border border-line p-3 sm:p-4">
                <p className="mb-3 text-[13px] font-semibold text-ink">Details</p>
                <ActivityDetails activity={modal.row.activity} tracked={activityTracked} />
              </div>
              {(modal.row.question_responses ?? []).length > 0 && <p className="text-[13px] font-semibold text-ink">Questions</p>}
              {(modal.row.question_responses ?? []).map((qr, qi) => {
                const isCorrect = qr.chosen === qr.correct;
                return (
                  <div
                    key={qi}
                    className={`rounded-card border p-3 sm:p-4 ${isCorrect ? "border-success/40 bg-success-tint" : "border-danger/40 bg-danger-tint"}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`flex-shrink-0 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${isCorrect ? "bg-success-tint text-success" : "bg-danger-tint text-danger"}`}>
                        {isCorrect ? "✓" : "✗"}
                      </span>
                      <div className="flex-1 min-w-0 space-y-2">
                        <p className="text-sm text-ink leading-relaxed break-words">{qr.question}</p>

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
        </div>
      )}
    </>
  );
}
