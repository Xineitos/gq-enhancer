"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import QuestionCard from "@/components/question-card";
import TestSidebar, { type QuestionState } from "@/components/test-sidebar";
import type { TestQuestion } from "@/lib/tests/types";
import type { ClientQuestion, GradedQuestion } from "@/lib/pools/engine";
import {
  saveTopicAnswer,
  startMasterTest,
  startTopicTest,
  submitMasterTest,
  submitTopicTest,
} from "@/lib/pools/actions";

export type PoolTestTarget =
  | { kind: "topic"; subject: string; topicSlug: string; title: string; pathId?: string }
  | { kind: "master"; pathId: string; domainSlug: string; title: string };

type TopicScore = { subject: string; slug: string; title: string; correct: number; total: number };

type Phase =
  | { kind: "loading" }
  | { kind: "answering"; sessionId: string; questions: ClientQuestion[] }
  | { kind: "submitting"; sessionId: string; questions: ClientQuestion[] }
  | { kind: "submitted"; score: number; total: number; graded: GradedQuestion[]; topicScores?: TopicScore[] }
  | { kind: "exhausted" }
  | { kind: "error"; message: string };

/** Pool-backed test — a topic test (10 questions) or a domain master test (40 questions). */
export default function PoolTest({ test }: { test: PoolTestTarget }) {
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const isMaster = test.kind === "master";
  const backHref =
    test.kind === "topic"
      ? `/topics/${test.subject}/${test.topicSlug}${test.pathId ? `?path=${test.pathId}` : ""}`
      : `/learning-paths?path=${test.pathId}`;
  const backLabel = test.kind === "topic" ? "← Back to Lesson" : "← Back to Learning Path";

  const begin = useCallback(async () => {
    setPhase({ kind: "loading" });
    setAnswers({});
    setFlagged(new Set());
    const res = test.kind === "topic" ? await startTopicTest(test.subject, test.topicSlug, test.pathId) : await startMasterTest(test.pathId, test.domainSlug);
    if (res.status === "ready") {
      setAnswers(res.answers);
      setPhase({ kind: "answering", sessionId: res.sessionId, questions: res.questions });
    } else if (res.status === "exhausted") setPhase({ kind: "exhausted" });
    else if (res.status === "unavailable") setPhase({ kind: "error", message: "This question pool isn't available yet." });
    else setPhase({ kind: "error", message: res.message });
  }, [test]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void begin();
  }, [begin]);

  function handleSelect(position: number, shownIndex: number) {
    if (phase.kind !== "answering") return;
    setAnswers((prev) => ({ ...prev, [position]: shownIndex }));
    saveTopicAnswer(phase.sessionId, position, shownIndex).catch(() => {});
  }

  function toggleFlag(position: number) {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(position)) next.delete(position);
      else next.add(position);
      return next;
    });
  }

  async function handleSubmit() {
    if (phase.kind !== "answering") return;
    const { sessionId, questions } = phase;
    setPhase({ kind: "submitting", sessionId, questions });
    if (test.kind === "topic") {
      const res = await submitTopicTest(sessionId, answers);
      if (res.status === "submitted") setPhase({ kind: "submitted", score: res.score, total: res.total, graded: res.questions });
      else { setPhase({ kind: "answering", sessionId, questions }); alert(res.message); return; }
    } else {
      const res = await submitMasterTest(sessionId, answers);
      if (res.status === "submitted") setPhase({ kind: "submitted", score: res.score, total: res.total, graded: res.questions, topicScores: res.topicScores });
      else { setPhase({ kind: "answering", sessionId, questions }); alert(res.message); return; }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (phase.kind === "loading") return <div className="text-gray-500 text-sm">Loading test...</div>;

  if (phase.kind === "exhausted") {
    return (
      <div className="max-w-2xl rounded-2xl border border-white/10 bg-gray-800/25 p-6">
        <p className="text-white font-semibold">You&apos;ve completed every question for this {isMaster ? "master test" : "topic"}.</p>
        <p className="text-sm text-gray-400 mt-1">Ask your admin to reset it if you&apos;d like to take more tests.</p>
        <Link href={backHref} className="inline-block mt-4 text-sm text-orange-400 hover:text-orange-300">{backLabel}</Link>
      </div>
    );
  }

  if (phase.kind === "error") {
    return (
      <div className="max-w-2xl rounded-2xl border border-red-500/30 bg-red-500/5 p-6">
        <p className="text-red-300 font-semibold">Something went wrong loading this test.</p>
        <p className="text-sm text-gray-400 mt-1">{phase.message}</p>
        <button onClick={() => void begin()} className="mt-4 text-sm text-orange-400 hover:text-orange-300">Try again</button>
      </div>
    );
  }

  const submitted = phase.kind === "submitted";
  const source: (ClientQuestion | GradedQuestion)[] = submitted ? phase.graded : phase.questions;
  const cards = source.map((c, i) => {
    const g = submitted ? (c as GradedQuestion) : null;
    const q: TestQuestion = {
      question: c.question, code: c.code, options: c.options,
      correct: g ? g.correct : -1, explanation: g ? g.explanation : "",
      reviewSlug: c.topic?.slug ?? (test.kind === "topic" ? test.topicSlug : ""),
    };
    return { q, chosen: g ? g.chosen : answers[i], label: c.topic?.title ?? test.title };
  });

  const total = cards.length;
  const allAnswered = !submitted && cards.every((_, i) => i in answers);
  const states: QuestionState[] = cards.map((c, i) =>
    submitted ? (c.chosen === c.q.correct ? "correct" : "incorrect") : i in answers ? "answered" : "unanswered"
  );
  const pct = submitted ? Math.round((phase.score / phase.total) * 100) : 0;

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8 lg:items-start">
      <div className="space-y-5">
        {submitted && (
          <div id="results" className="scroll-mt-24 rounded-2xl border border-white/10 bg-gray-800/25 p-6 space-y-4">
            <div>
              <p className="text-2xl font-bold text-white">
                {phase.score}/{phase.total}
                <span className="text-base font-normal text-gray-400 ml-2">({pct}%)</span>
              </p>
              <p className={`text-sm font-medium mt-1 ${pct === 100 ? "text-green-400" : pct >= 80 ? "text-yellow-400" : "text-red-400"}`}>
                {pct === 100 ? "Perfect score!" : pct >= 80 ? "Good — almost there." : isMaster ? "Review the topics below." : `Review the ${test.title} lesson before the master test.`}
              </p>
            </div>
            {phase.topicScores && (
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">By topic</p>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {phase.topicScores.map((t) => (
                    <Link
                      key={`${t.subject}/${t.slug}`}
                      href={`/topics/${t.subject}/${t.slug}`}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors ${
                        t.correct === t.total ? "border-green-500/30 text-green-200" : "border-red-500/30 text-red-200 hover:bg-red-500/5"
                      }`}
                    >
                      <span className="truncate mr-2">{t.title}</span>
                      <span className="font-semibold">{t.correct}/{t.total}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
              <Link href={backHref} className="text-sm text-gray-400 hover:text-white">{backLabel}</Link>
              <button onClick={() => void begin()} className="text-sm text-orange-400 hover:text-orange-300">Take another test →</button>
            </div>
          </div>
        )}

        {cards.map((c, i) => (
          <QuestionCard
            key={i}
            q={c.q}
            index={i}
            total={total}
            chosen={c.chosen}
            onSelect={(oi) => handleSelect(i, oi)}
            submitted={submitted}
            topicLabel={c.label}
            flagged={flagged.has(i)}
            onToggleFlag={() => toggleFlag(i)}
            revealCorrect={!isMaster}
            explainWrong={!isMaster}
          />
        ))}

        {!submitted && (
          <div className="lg:hidden sticky bottom-6 z-10 flex items-center justify-between bg-gray-900/80 backdrop-blur border border-white/10 rounded-2xl px-5 py-4">
            <span className="text-sm text-gray-400">{Object.keys(answers).length} of {total} answered</span>
            <button
              onClick={handleSubmit}
              disabled={!allAnswered || phase.kind === "submitting"}
              className="rounded-full bg-orange-400 hover:bg-orange-300 disabled:opacity-40 disabled:cursor-not-allowed text-gray-950 text-sm font-semibold px-6 py-2.5"
            >
              {phase.kind === "submitting" ? "Submitting..." : "Submit Test"}
            </button>
          </div>
        )}
      </div>

      <aside className="hidden lg:block sticky top-24">
        <TestSidebar
          states={states}
          submitted={submitted}
          canSubmit={allAnswered && phase.kind !== "submitting"}
          onSubmit={handleSubmit}
          score={submitted ? phase.score : 0}
          flagged={flagged}
        />
      </aside>
    </div>
  );
}
