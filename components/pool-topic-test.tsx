"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import QuestionCard from "@/components/question-card";
import TestSidebar, { type QuestionState } from "@/components/test-sidebar";
import type { TestQuestion } from "@/lib/tests/types";
import type { ClientQuestion, GradedQuestion } from "@/lib/pools/engine";
import { saveTopicAnswer, startTopicTest, submitTopicTest } from "@/lib/pools/actions";

interface Props {
  subject: string;
  topicSlug: string;
  topicTitle: string;
}

type Phase =
  | { kind: "loading" }
  | { kind: "answering"; sessionId: string; questions: ClientQuestion[] }
  | { kind: "submitting"; sessionId: string; questions: ClientQuestion[] }
  | { kind: "submitted"; score: number; total: number; graded: GradedQuestion[] }
  | { kind: "exhausted" }
  | { kind: "error"; message: string };

/** Topic test backed by a question pool: 10 random questions, held until submitted. */
export default function PoolTopicTest({ subject, topicSlug, topicTitle }: Props) {
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());

  const begin = useCallback(async () => {
    setPhase({ kind: "loading" });
    setAnswers({});
    setFlagged(new Set());
    const res = await startTopicTest(subject, topicSlug);
    if (res.status === "ready") {
      setAnswers(res.answers);
      setPhase({ kind: "answering", sessionId: res.sessionId, questions: res.questions });
    } else if (res.status === "exhausted") {
      setPhase({ kind: "exhausted" });
    } else if (res.status === "unavailable") {
      setPhase({ kind: "error", message: "This topic's question pool isn't available yet." });
    } else {
      setPhase({ kind: "error", message: res.message });
    }
  }, [subject, topicSlug]);

  useEffect(() => {
    // Load (or resume) the test once the page mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void begin();
  }, [begin]);

  function handleSelect(position: number, shownIndex: number) {
    if (phase.kind !== "answering") return;
    setAnswers((prev) => ({ ...prev, [position]: shownIndex }));
    saveTopicAnswer(phase.sessionId, position, shownIndex).catch(() => {
      /* saving progress is best-effort; the answer is still kept in the page */
    });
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
    const res = await submitTopicTest(sessionId, answers);
    if (res.status === "submitted") {
      setPhase({ kind: "submitted", score: res.score, total: res.total, graded: res.questions });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setPhase({ kind: "answering", sessionId, questions });
      alert(res.message);
    }
  }

  // ── Non-test states ────────────────────────────────────────────────────
  if (phase.kind === "loading") {
    return <div className="text-gray-500 text-sm">Loading test...</div>;
  }

  if (phase.kind === "exhausted") {
    return (
      <div className="max-w-2xl rounded-2xl border border-white/10 bg-gray-800/25 p-6">
        <p className="text-white font-semibold">You&apos;ve completed every question for this topic.</p>
        <p className="text-sm text-gray-400 mt-1">Ask your admin to reset it if you&apos;d like to take more tests.</p>
        <Link
          href={`/topics/${subject}/${topicSlug}`}
          className="inline-block mt-4 text-sm text-orange-400 hover:text-orange-300 transition-colors"
        >
          ← Back to Lesson
        </Link>
      </div>
    );
  }

  if (phase.kind === "error") {
    return (
      <div className="max-w-2xl rounded-2xl border border-red-500/30 bg-red-500/5 p-6">
        <p className="text-red-300 font-semibold">Something went wrong loading this test.</p>
        <p className="text-sm text-gray-400 mt-1">{phase.message}</p>
        <button onClick={() => void begin()} className="mt-4 text-sm text-orange-400 hover:text-orange-300">
          Try again
        </button>
      </div>
    );
  }

  // ── Answering / submitted ──────────────────────────────────────────────
  const submitted = phase.kind === "submitted";
  const cards: { q: TestQuestion; chosen: number | undefined }[] = submitted
    ? phase.graded.map((g) => ({
        q: { question: g.question, code: g.code, options: g.options, correct: g.correct, explanation: g.explanation, reviewSlug: topicSlug },
        chosen: g.chosen,
      }))
    : phase.questions.map((c, i) => ({
        q: { question: c.question, code: c.code, options: c.options, correct: -1, explanation: "", reviewSlug: topicSlug },
        chosen: answers[i],
      }));

  const total = cards.length;
  const allAnswered = !submitted && cards.every((_, i) => i in answers);
  const states: QuestionState[] = cards.map((c, i) =>
    submitted ? (c.chosen === c.q.correct ? "correct" : "incorrect") : i in answers ? "answered" : "unanswered"
  );
  const score = submitted ? phase.score : 0;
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
                {pct === 100 ? "Perfect score!" : pct >= 80 ? "Good — almost there." : `Review the ${topicTitle} lesson before the master test.`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
              <Link href={`/topics/${subject}/${topicSlug}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                ← Back to Lesson
              </Link>
              <button onClick={() => void begin()} className="text-sm text-orange-400 hover:text-orange-300 transition-colors">
                Take another test →
              </button>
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
            topicLabel={topicTitle}
            flagged={flagged.has(i)}
            onToggleFlag={() => toggleFlag(i)}
            revealCorrect
            explainWrong
          />
        ))}

        {!submitted && (
          <div className="lg:hidden sticky bottom-6 z-10 flex items-center justify-between bg-gray-900/80 backdrop-blur border border-white/10 rounded-2xl px-5 py-4">
            <span className="text-sm text-gray-400">
              {Object.keys(answers).length} of {total} answered
            </span>
            <button
              onClick={handleSubmit}
              disabled={!allAnswered || phase.kind === "submitting"}
              className="rounded-full bg-orange-400 hover:bg-orange-300 disabled:opacity-40 disabled:cursor-not-allowed text-gray-950 text-sm font-semibold px-6 py-2.5 transition-colors"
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
          score={score}
          flagged={flagged}
        />
      </aside>
    </div>
  );
}
