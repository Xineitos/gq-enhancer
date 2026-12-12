"use client";

import { useEffect, useState } from "react";
import type { TestActivity } from "@/lib/pools/activity";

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
  /** What the browser recorded while the test was answered (migration 022); null when nothing was recorded */
  activity?: Partial<TestActivity> | null;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p === 100) return "text-success";
  if (p >= 80) return "text-warning";
  return "text-danger";
}

function barColor(p: number) {
  if (p === 100) return "bg-success";
  if (p >= 80) return "bg-warning";
  return "bg-danger";
}

/** "error-handling" → "Error handling" */
function humanize(slug: string) {
  const s = slug.replace(/-/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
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

export default function MasterHistory({ results, activityTracked = true }: { results: MasterResult[]; activityTracked?: boolean }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  // The attempt whose "Details" pop-up is open.
  const [details, setDetails] = useState<MasterResult | null>(null);
  // Attempts whose question-by-question breakdown is showing (hidden until "Show questions").
  const [showQs, setShowQs] = useState<Set<string>>(new Set());
  const toggleQs = (id: string) =>
    setShowQs((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  if (results.length === 0) return null;

  return (
    <section>
      <h2 className="text-[15px] font-semibold text-ink mb-3">Master tests</h2>
      <div className="space-y-2">
        {results.map((r) => {
          const p = pct(r.score, r.total);
          // Domain master tests carry a server-built label; the rest are the original fixed master tests.
          const label =
            r.label ??
            (r.subject === "combined" ? "Full GQ Master" : r.subject === "javascript" ? "JavaScript Master" : r.subject === "react" ? "React Master" : "Master test");
          const missed: string[] = r.missed_topics ?? [];
          const scores = r.topic_scores ?? {};
          const isOpen = expanded === r.id;

          return (
            <div key={r.id} className={`rounded-[16px] border bg-panel transition-colors ${isOpen ? "border-ink-muted/40" : "border-line"}`}>
              {/* Attempt header — click to open the breakdown */}
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpanded(isOpen ? null : r.id)}
                className="group w-full flex items-center gap-3 px-4 py-3 text-left rounded-[16px] outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
              >
                <span className="w-9 h-9 shrink-0 rounded-full bg-primary text-on-solid text-[12px] font-bold inline-flex items-center justify-center" aria-hidden>
                  M
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-semibold text-ink truncate">{label}</span>
                  <span className="block text-[12px] text-ink-muted">{formatDateTime(r.created_at)}</span>
                </span>
                <span className="ml-auto flex items-center gap-4 shrink-0">
                  <span className="hidden sm:block w-32 h-1.5 rounded-full bg-tint overflow-hidden" aria-hidden>
                    <span className={`block h-full ${barColor(p)}`} style={{ width: `${Math.max(p, 4)}%` }} />
                  </span>
                  <span className="text-right">
                    <span className={`block text-[15px] font-bold tabular-nums ${scoreColor(p)}`}>{p}%</span>
                    <span className="block text-[11px] text-ink-muted tabular-nums">
                      {r.score}/{r.total}
                    </span>
                  </span>
                  <span className="w-7 h-7 rounded-full border border-line inline-flex items-center justify-center text-ink-muted group-hover:text-ink transition-colors">
                    <svg viewBox="0 0 16 16" className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-0" : "-rotate-90"}`} aria-hidden>
                      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </button>

              {/* Expanded detail — smooth height + fade (grid-rows 0fr → 1fr) */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
                inert={!isOpen}
              >
                <div className="overflow-hidden">
                <div className="px-4 pt-1 pb-4 space-y-5 border-t border-line mx-0">

                  {/* Per-topic scores */}
                  {Object.keys(scores).length > 0 && (
                    <div>
                      <p className="mt-4 mb-2 text-[12px] font-semibold text-ink">Score per topic</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2">
                        {Object.entries(scores).map(([slug, { correct, total: t }]) => {
                          const tp = pct(correct, t);
                          return (
                            <div key={slug} className="rounded-[14px] border border-line bg-tint/40 px-3.5 pt-2.5 pb-3">
                              <span className="flex items-center justify-between gap-3">
                                <span className="min-w-0 truncate text-[13px] font-semibold text-ink">{humanize(slug)}</span>
                                <span className={`shrink-0 text-[13px] font-bold tabular-nums ${scoreColor(tp)}`}>
                                  {correct}/{t}
                                </span>
                              </span>
                              <span className="mt-2 block h-1 rounded-full bg-tint overflow-hidden">
                                <span className={`block h-full ${barColor(tp)}`} style={{ width: `${Math.max(tp, 4)}%` }} />
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Missed topics */}
                  {missed.length > 0 && (
                    <div>
                      <p className="mb-2 text-[12px] font-semibold text-ink">
                        Topics missed <span className="font-normal text-ink-soft">· {missed.length}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {missed.map((slug) => (
                          <span key={slug} className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border border-danger/25 bg-danger-tint text-[12px] text-ink">
                            <span className="w-1.5 h-1.5 rounded-full bg-danger" aria-hidden />
                            {humanize(slug)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Details: what the browser recorded during the attempt */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setDetails(r)}
                      className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full border border-line bg-panel text-[12px] font-medium text-ink hover:border-ink-muted/50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-ink-muted" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      Details
                      {flagCount(r.activity) > 0 && (
                        <span className="rounded-full bg-danger-tint text-danger px-1.5 text-[11px] font-semibold tabular-nums">{flagCount(r.activity)}</span>
                      )}
                    </button>
                  </div>

                  {/* Per-question breakdown */}
                  {r.question_responses && r.question_responses.length > 0 && (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleQs(r.id)}
                        aria-expanded={showQs.has(r.id)}
                        className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full border border-line bg-panel text-[12px] font-medium text-ink hover:border-ink-muted/50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                      >
                        <svg viewBox="0 0 16 16" className={`w-3 h-3 text-ink-muted transition-transform duration-200 ${showQs.has(r.id) ? "rotate-0" : "-rotate-90"}`} aria-hidden>
                          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {showQs.has(r.id) ? "Hide questions" : "Show questions"}
                        <span className="text-ink-soft font-normal">· {r.question_responses.length}</span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${showQs.has(r.id) ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                        inert={!showQs.has(r.id)}
                      >
                      <div className="overflow-hidden">
                      <div className="space-y-3 pt-3">
                        {r.question_responses.map((qr, qi) => {
                          const isCorrect = qr.chosen === qr.correct;
                          return (
                            <div
                              key={qi}
                              className={`rounded-[14px] border p-4 ${isCorrect ? "border-success/40 bg-success-tint" : "border-danger/40 bg-danger-tint"}`}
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
                                  <p className="text-xs text-ink-soft">Topic: {humanize(qr.reviewSlug)}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      </div>
                      </div>
                    </div>
                  )}

                  {missed.length === 0 && Object.keys(scores).length === 0 && (!r.question_responses || r.question_responses.length === 0) && (
                    <p className="pt-4 text-xs text-ink-soft">No detailed breakdown available for this attempt.</p>
                  )}
                </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {details && <DetailsModal result={details} tracked={activityTracked} onClose={() => setDetails(null)} />}
    </section>
  );
}

/** Things worth a look: leaving the page, copy/cut/paste, right-click, screenshot keys. */
function flagCount(a: Partial<TestActivity> | null | undefined): number {
  if (!a) return 0;
  return (a.left ?? 0) + (a.copy ?? 0) + (a.cut ?? 0) + (a.paste ?? 0) + (a.rightClick ?? 0) + (a.screenshot ?? 0);
}

function duration(ms: number): string {
  const s = Math.round(ms / 1000);
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
}

const EVENT_LABEL: Record<string, string> = {
  left: "Left the page",
  back: "Came back",
  copy: "Copied",
  cut: "Cut",
  paste: "Pasted",
  rightClick: "Right-clicked",
  screenshot: "Screenshot key",
};

/** Pop-up with the attempt's recorded activity: counts and a timeline. */
function DetailsModal({ result, tracked, onClose }: { result: MasterResult; tracked: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const a = result.activity;
  const recorded = !!a && Object.keys(a).length > 0;
  const stats = [
    { label: "Left the page", value: a?.left ?? 0, warn: (a?.left ?? 0) > 0 },
    { label: "Time away", value: duration(a?.awayMs ?? 0), warn: (a?.awayMs ?? 0) > 0 },
    { label: "Copied", value: a?.copy ?? 0, warn: (a?.copy ?? 0) > 0 },
    { label: "Cut", value: a?.cut ?? 0, warn: (a?.cut ?? 0) > 0 },
    { label: "Pasted", value: a?.paste ?? 0, warn: (a?.paste ?? 0) > 0 },
    { label: "Right-clicks", value: a?.rightClick ?? 0, warn: (a?.rightClick ?? 0) > 0 },
    { label: "Screenshot keys", value: a?.screenshot ?? 0, warn: (a?.screenshot ?? 0) > 0 },
  ];
  const events = a?.events ?? [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Test details"
        className="tile-pop w-full max-w-xl max-h-[85vh] flex flex-col rounded-[22px] border border-line bg-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-line">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-ink">Details</p>
            <p className="text-[12px] text-ink-muted truncate">
              {result.label ?? "Master test"} · {formatDateTime(result.created_at)}
            </p>
          </div>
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

        <div className="overflow-y-auto px-6 py-5 space-y-5">
          {!tracked ? (
            <p className="text-[13px] text-ink-muted">Activity tracking isn&apos;t switched on yet — run migration 022_test_activity.sql.</p>
          ) : !recorded ? (
            <p className="text-[13px] text-ink-muted">No activity recorded for this attempt. It was taken before tracking was added, or nothing happened during it.</p>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {stats.map((s) => (
                  <div key={s.label} className={`rounded-[14px] border px-3 py-2.5 ${s.warn ? "border-danger/25 bg-danger-tint" : "border-line bg-tint/40"}`}>
                    <p className={`text-[18px] font-bold tabular-nums ${s.warn ? "text-danger" : "text-ink"}`}>{s.value}</p>
                    <p className="text-[11px] text-ink-muted">{s.label}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="mb-2 text-[12px] font-semibold text-ink">Timeline</p>
                {events.length === 0 ? (
                  <p className="text-[12px] text-ink-muted">Nothing happened during the test.</p>
                ) : (
                  <ol className="space-y-1">
                    {events.map((e, i) => (
                      <li key={i} className="flex items-center justify-between gap-3 rounded-[10px] px-2.5 py-1.5 text-[12px] odd:bg-tint/40">
                        <span className={e.type === "back" ? "text-ink-muted" : "text-ink"}>
                          {EVENT_LABEL[e.type] ?? e.type}
                          {e.type === "back" && e.ms != null && <span className="text-ink-soft"> · away {duration(e.ms)}</span>}
                        </span>
                        <span className="text-ink-soft tabular-nums">
                          {new Date(e.t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" })}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </>
          )}
          <p className="text-[11px] text-ink-soft leading-relaxed">
            Recorded by the browser while the test was open. Screenshots are counted only from keys the browser can see (Print Screen, Cmd+Shift+3/4/5) — snipping tools, phone photos and screen recorders can&apos;t be detected, so treat this as a signal, not proof.
          </p>
        </div>
      </div>
    </div>
  );
}
