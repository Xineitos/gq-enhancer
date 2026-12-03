"use client";

import { useState } from "react";

interface MasterResult {
  id: string;
  subject: string;
  score: number;
  total: number;
  created_at: string;
  missed_topics: string[] | null;
  topic_scores: Record<string, { correct: number; total: number }> | null;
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

export default function MasterHistory({ results }: { results: MasterResult[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (results.length === 0) return null;

  return (
    <section>
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Master Tests</h2>
      <div className="rounded-2xl border border-gray-800 overflow-hidden">
        {results.map((r, i) => {
          const p = pct(r.score, r.total);
          const label = r.subject === "combined" ? "Full GQ Master" : r.subject === "javascript" ? "JavaScript Master" : "React Master";
          const missed: string[] = r.missed_topics ?? [];
          const scores = r.topic_scores ?? {};
          const isOpen = expanded === r.id;

          return (
            <div key={r.id} className={i < results.length - 1 ? "border-b border-gray-800" : ""}>
              {/* Row header — clickable */}
              <button
                onClick={() => setExpanded(isOpen ? null : r.id)}
                className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-gray-800/40 transition-colors text-left"
              >
                <div>
                  <p className="text-sm text-white">{label}</p>
                  <p className="text-xs text-gray-600">{formatDate(r.created_at)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-bold ${scoreColor(p)}`}>{r.score}/{r.total} ({p}%)</span>
                  <span className="text-gray-600 text-xs">{isOpen ? "▲" : "▼"}</span>
                </div>
              </button>

              {/* Expanded detail */}
              {isOpen && (
                <div className="px-5 pb-5 space-y-5 border-t border-gray-800/60">

                  {/* Per-topic scores */}
                  {Object.keys(scores).length > 0 && (
                    <div className="pt-4">
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Questions per Topic</p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {Object.entries(scores).map(([slug, { correct, total: t }]) => {
                          const tp = pct(correct, t);
                          return (
                            <div key={slug} className="flex items-center justify-between bg-gray-900 rounded-xl px-3 py-2">
                              <span className="text-xs text-gray-400 truncate mr-2">{slug.replace(/-/g, " ")}</span>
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
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Topics to Review ({missed.length})</p>
                      <div className="flex flex-wrap gap-2">
                        {missed.map((slug) => (
                          <span key={slug} className="text-xs px-3 py-1.5 rounded-lg bg-red-500/10 text-red-300 border border-red-500/20">
                            {slug.replace(/-/g, " ")}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {missed.length === 0 && Object.keys(scores).length === 0 && (
                    <p className="text-xs text-gray-600 pt-4">No detailed breakdown available for this attempt.</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
