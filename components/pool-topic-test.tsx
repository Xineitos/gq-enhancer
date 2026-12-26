"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import QuestionCard from "@/components/question-card";
import TestSidebar, { nextMistake, QuestionStrip, scrollToId, type QuestionState } from "@/components/test-sidebar";
import type { TestQuestion } from "@/lib/tests/types";
import type { ClientQuestion, GradedQuestion } from "@/lib/pools/engine";
import { scrollToY } from "@/lib/scroller";
import { reviewHref, reviewWhere } from "@/lib/lessons/review-href";
import { useTestActivity } from "@/components/use-test-activity";
import {
  saveTopicAnswer,
  startMasterTest,
  startTopicTest,
  submitMasterTest,
  submitTopicTest,
} from "@/lib/pools/actions";
import type { ReviewStatus } from "@/lib/pools/review-status";

export type PoolTestTarget =
  | { kind: "topic"; subject: string; topicSlug: string; title: string; pathId?: string; customPathId?: string }
  | { kind: "master"; pathId: string; domainSlug: string; title: string; customPathId?: string };

type TopicScore = { subject: string; slug: string; title: string; correct: number; total: number };

type Phase =
  | { kind: "loading" }
  | { kind: "answering"; sessionId: string; questions: ClientQuestion[] }
  | { kind: "submitting"; sessionId: string; questions: ClientQuestion[] }
  | { kind: "submitted"; score: number; total: number; graded: GradedQuestion[]; topicScores?: TopicScore[] }
  | { kind: "exhausted" }
  | { kind: "error"; message: string };

/**
 * Pool-backed test — a topic test (10 or 15 questions) or a domain master test (40 questions).
 * review (topic tests): where the topic stood on the student's review list before this test, so the
 * results can say what the test changed, plus the next topic of the learning path.
 */
export default function PoolTest({ test: testProp, review: reviewProp }: { test: PoolTestTarget; review?: ReviewStatus }) {
  // The page passes a new object on every server render (router.refresh() after submit re-renders
  // it), so keep one object per actual test: otherwise begin() would change and start a new test.
  const testKey = JSON.stringify(testProp);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const test = useMemo(() => testProp, [testKey]);
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  // router.refresh() after submit re-renders the page, which works the review status out again AFTER
  // this test (the topic may now be cleared). Keep the status from when the test started; a retake
  // picks up the newest one.
  const [before, setBefore] = useState(reviewProp);
  const latestReview = useRef(reviewProp);
  useEffect(() => {
    latestReview.current = reviewProp;
  }, [reviewProp]);
  const router = useRouter();
  const isMaster = test.kind === "master";
  // Opened from a custom master path (customPathId): every link keeps the student inside it.
  const cpQuery = test.customPathId ? `cp=${test.customPathId}` : "";
  const join = (...parts: (string | false | undefined)[]) => {
    const q = parts.filter(Boolean).join("&");
    return q ? `?${q}` : "";
  };
  const backHref =
    test.kind === "topic"
      ? `/topics/${test.subject}/${test.topicSlug}${join(test.pathId && `path=${test.pathId}`, cpQuery)}`
      : test.customPathId
      ? `/learning-paths?custom=${test.customPathId}`
      : `/learning-paths?path=${test.pathId}`;
  const topicHref = (subject: string, slug: string) =>
    `/topics/${subject}/${slug}${join(test.kind === "master" && `path=${test.pathId}`, cpQuery)}`;
  const backLabel = test.kind === "topic" ? "← Back to Lesson" : "← Back to Learning Path";

  // While answering: record leaving the page, copy/paste and screenshot keys (admin "Details").
  const { flush: flushActivity } = useTestActivity(phase.kind === "answering" || phase.kind === "submitting" ? phase.sessionId : null);

  const begin = useCallback(async () => {
    setPhase({ kind: "loading" });
    setAnswers({});
    setFlagged(new Set());
    setBefore(latestReview.current);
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
    await flushActivity(); // the session closes on submit, so send the last activity first
    if (test.kind === "topic") {
      const res = await submitTopicTest(sessionId, answers);
      if (res.status === "submitted") setPhase({ kind: "submitted", score: res.score, total: res.total, graded: res.questions });
      else { setPhase({ kind: "answering", sessionId, questions }); alert(res.message); return; }
    } else {
      const res = await submitMasterTest(sessionId, answers);
      if (res.status === "submitted") setPhase({ kind: "submitted", score: res.score, total: res.total, graded: res.questions, topicScores: res.topicScores });
      else { setPhase({ kind: "answering", sessionId, questions }); alert(res.message); return; }
    }
    scrollToY(0, true);
    // The page header (server-rendered) shows "N of M tests left": re-render it so it counts this test.
    router.refresh();
  }

  if (phase.kind === "loading") return <div className="text-ink-muted text-sm">Loading test...</div>;

  if (phase.kind === "exhausted") {
    return (
      <div className="max-w-2xl rounded-card border border-line bg-subtle p-6">
        <p className="text-ink font-semibold">You&apos;ve completed every question for this {isMaster ? "master test" : "topic"}.</p>
        <p className="text-sm text-ink-muted mt-1">Ask your admin to reset it if you&apos;d like to take more tests.</p>
        <Link href={backHref} className="inline-block mt-4 text-sm text-primary hover:text-primary">{backLabel}</Link>
      </div>
    );
  }

  if (phase.kind === "error") {
    return (
      <div className="max-w-2xl rounded-card border border-danger/40 bg-danger-tint p-6">
        <p className="text-danger font-semibold">Something went wrong loading this test.</p>
        <p className="text-sm text-ink-muted mt-1 [overflow-wrap:anywhere]">{phase.message}</p>
        <button onClick={() => void begin()} className="mt-4 text-sm text-primary hover:text-primary">Try again</button>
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
    // Wrong answers link back to the lesson section (and term) the question covers.
    const review = g?.review
      ? {
          href: reviewHref(g.review, join(test.kind === "topic" ? test.pathId && `path=${test.pathId}` : `path=${test.pathId}`, cpQuery)),
          where: reviewWhere(g.review, isMaster ? c.topic?.title : undefined),
        }
      : undefined;
    return { q, chosen: g ? g.chosen : answers[i], label: c.topic?.title ?? test.title, review };
  });

  const total = cards.length;
  const allAnswered = !submitted && cards.every((_, i) => i in answers);
  const states: QuestionState[] = cards.map((c, i) =>
    submitted ? (c.chosen === c.q.correct ? "correct" : "incorrect") : i in answers ? "answered" : "unanswered"
  );
  const pct = submitted ? Math.round((phase.score / phase.total) * 100) : 0;
  const mistakes = states.flatMap((s, i) => (s === "incorrect" ? [i] : []));
  // After 100% on a topic test, the next topic is the useful next step (retakes are limited).
  const nextTopic = submitted && pct === 100 && test.kind === "topic" ? before?.nextTopic : undefined;
  const reviewNote = submitted ? reviewMessage(test, before, pct, phase.topicScores) : null;

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] xl:grid-cols-[minmax(0,1fr)_340px] lg:gap-6 lg:items-start">
      <div className="space-y-5">
        {submitted && (
          <div id="results" className="scroll-mt-24 rounded-[22px] border border-line bg-panel p-5 sm:p-6 space-y-4">
            <div>
              <p className="text-2xl font-bold text-ink">
                {phase.score}/{phase.total}
                <span className="text-base font-normal text-ink-muted ml-2">({pct}%)</span>
              </p>
              <p className={`text-sm font-medium mt-1 ${pct === 100 ? "text-perfect" : pct >= 80 ? "text-success" : pct >= 60 ? "text-warning" : "text-danger"}`}>
                {pct === 100 ? "Perfect score!" : pct >= 80 ? "Good — almost there." : isMaster ? "Review the topics below." : `Review the ${test.title} lesson before the master test.`}
              </p>
            </div>
            {phase.topicScores && (
              <div>
                <p className="text-xs text-ink-muted uppercase tracking-wide mb-2">By topic</p>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {phase.topicScores.map((t) => (
                    <Link
                      key={`${t.subject}/${t.slug}`}
                      href={topicHref(t.subject, t.slug)}
                      className={`flex items-center justify-between gap-2 rounded-control border px-3 py-2 text-xs transition-colors ${
                        t.correct === t.total ? "border-success/40 text-success" : "border-danger/40 text-danger hover:bg-danger-tint"
                      }`}
                    >
                      <span className="min-w-0 break-words sm:truncate" title={t.title}>{t.title}</span>
                      <span className="shrink-0 font-semibold">{t.correct}/{t.total}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {reviewNote && (
              <p className={`rounded-[14px] border px-4 py-3 text-sm text-ink ${reviewNote.tone}`}>
                {reviewNote.text}{" "}
                <Link href="/profile#to-review" className="font-medium text-primary hover:opacity-80 whitespace-nowrap">
                  See your review list →
                </Link>
              </p>
            )}
            {nextTopic ? (
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-4 border-t border-line">
                <Link
                  href={nextTopic.href}
                  className="inline-flex items-center justify-center min-h-10 px-5 py-2 rounded-tag text-sm font-semibold bg-primary hover:bg-primary-hover text-on-solid text-center [overflow-wrap:anywhere]"
                >
                  Next topic: {nextTopic.title} →
                </Link>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href={backHref} className="text-sm text-ink-muted hover:text-ink">{backLabel}</Link>
                  <button onClick={() => void begin()} className="text-sm text-ink-muted hover:text-ink">Take another test</button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-line">
                <Link href={backHref} className="text-sm text-ink-muted hover:text-ink">{backLabel}</Link>
                {/* At 100% another test isn't needed (tests are limited), so it isn't pushed. */}
                <button onClick={() => void begin()} className={`text-sm ${pct === 100 ? "text-ink-muted hover:text-ink" : "text-primary hover:text-primary"}`}>
                  {pct === 100 ? "Take another test" : "Take another test →"}
                </button>
              </div>
            )}
          </div>
        )}

        {!submitted && (
          <p className="flex items-center gap-2 rounded-[14px] border border-line bg-panel px-4 py-2.5 text-[12px] text-ink-muted">
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            This test records when you leave the page, copy or paste, and use screenshot keys. Your admin can see it.
          </p>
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
            topicLabel={isMaster ? undefined : c.label}
            flagged={flagged.has(i)}
            onToggleFlag={() => toggleFlag(i)}
            revealCorrect={!isMaster}
            explainWrong={!isMaster}
            review={c.review}
          />
        ))}

        {/* Narrow screens (no side panel): a sticky bar with the question navigator and submit, or
            after submitting, the next mistake. Questions keep a bottom scroll margin (scroll-mb-44 on
            QuestionCard) so jumping or tabbing to one never leaves it under this bar. */}
        <div className="lg:hidden sticky bottom-[calc(5.5rem+env(safe-area-inset-bottom))] md:bottom-4 z-10 bg-panel shadow-card border border-line rounded-[22px] px-4 py-3 space-y-2.5">
          <QuestionStrip states={states} flagged={flagged} submitted={submitted} />
          {submitted ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={() => scrollToId("results")} className="text-sm text-ink-muted hover:text-ink">
                Summary ↑
              </button>
              {mistakes.length > 0 && (
                <button
                  type="button"
                  onClick={() => scrollToId(`q-${nextMistake(mistakes)}`)}
                  className="inline-flex items-center justify-center h-10 px-4 rounded-tag text-sm font-semibold bg-primary hover:bg-primary-hover text-on-solid"
                >
                  Next mistake ↓ <span className="ml-1 font-normal opacity-70">({mistakes.length})</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-ink-muted">{Object.keys(answers).length} of {total} answered</span>
              <button
                onClick={handleSubmit}
                disabled={!allAnswered || phase.kind === "submitting"}
                className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-tag text-sm font-medium bg-primary hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed text-on-solid"
              >
                {phase.kind === "submitting" ? "Submitting…" : "Submit test"}
              </button>
            </div>
          )}
        </div>
      </div>

      <aside className="hidden lg:block sticky top-6">
        <TestSidebar
          states={states}
          submitted={submitted}
          canSubmit={allAnswered && phase.kind !== "submitting"}
          onSubmit={handleSubmit}
          score={submitted ? phase.score : 0}
          flagged={flagged}
          finishHref={backHref}
        />
      </aside>
    </div>
  );
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * The line under the score saying what this test did to the student's "To review" list (the rule is
 * in lib/pools/progress.ts: a topic leaves the list at 100% on its topic test).
 * Topic tests use where the topic stood before the test; master tests use the topics it missed.
 */
function reviewMessage(
  test: PoolTestTarget,
  before: ReviewStatus | undefined,
  pct: number,
  topicScores: TopicScore[] | undefined
): { text: string; tone: string } | null {
  const good = "border-success/40 bg-success-tint";
  const todo = "border-warning/40 bg-warning-tint";
  if (test.kind === "master") {
    const missed = (topicScores ?? []).filter((t) => t.correct < t.total).length;
    if (missed === 0) return null;
    return { text: `${plural(missed, "topic")} added to your review list. Score 100% on each topic test to clear them.`, tone: todo };
  }
  if (!before) return null;
  const name = test.title;
  if (pct === 100) {
    if (before.wasOnReview) {
      const left = Math.max(0, before.reviewCount - 1);
      return {
        text: `${name} is cleared from your review list. ${left === 0 ? "Nothing left to review." : `${plural(left, "topic")} left to review.`}`,
        tone: good,
      };
    }
    return { text: `${name} is at 100%, so it's not on your review list.`, tone: good };
  }
  // The best score counts, so a lower score after 100% doesn't put the topic back on the list.
  if (before.wasMastered) return { text: `Your best on ${name} is still 100%, so it stays off your review list.`, tone: good };
  const count = before.wasOnReview ? before.reviewCount : before.reviewCount + 1;
  return {
    text: `${name} ${before.wasOnReview ? "stays on" : "is now on"} your review list until you score 100% on a topic test. ${plural(count, "topic")} to review.`,
    tone: todo,
  };
}
