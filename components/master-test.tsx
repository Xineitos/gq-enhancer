"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import type { TestQuestion, MasterTestSet } from "@/lib/tests/types";
import { createClient } from "@/lib/supabase/client";
import QuestionCard from "@/components/question-card";
import { scrollToY } from "@/lib/scroller";
import TestSidebar, { type QuestionState } from "@/components/test-sidebar";

interface Props {
  testSet: MasterTestSet;
}

type Phase = "answering" | "submitted";

const SUBJECT_PATHS: Record<string, string> = {
  javascript: "javascript",
  react: "react",
  // combined: reviewSlug alone is enough — pages exist under both subjects
};

function reviewHref(subject: MasterTestSet["subject"], slug: string): string {
  if (subject === "combined") {
    // Guess subject from known React slugs
    const reactSlugs = new Set([
      "component-identity", "rendering-tracing", "custom-hooks", "event-handling",
      "use-callback", "error-boundaries", "suspense", "use-effect",
      "functional-state", "key-remounting", "render-effect-order", "context-providers",
    ]);
    const sub = reactSlugs.has(slug) ? "react" : "javascript";
    return `/topics/${sub}/${slug}`;
  }
  return `/topics/${SUBJECT_PATHS[subject]}/${slug}`;
}

export default function MasterTest({ testSet }: Props) {
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [variantIndex, setVariantIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [phase, setPhase] = useState<Phase>("answering");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [flagged, setFlagged] = useState<Set<number>>(new Set());

  // Start on the variant after the one this user last completed, so a finished
  // variant is never served again back-to-back. First attempt is random.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      let idx = Math.floor(Math.random() * testSet.variants.length);
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data } = await supabase
            .from("master_test_results")
            .select("variant_index")
            .eq("user_id", user.id)
            .eq("subject", testSet.subject)
            .not("variant_index", "is", null)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();
          if (data?.variant_index != null) {
            idx = (data.variant_index + 1) % testSet.variants.length;
          }
        }
      } catch {
        // fall back to the random pick
      }
      if (cancelled) return;
      setVariantIndex(idx);
      setQuestions(testSet.variants[idx]);
    })();
    return () => {
      cancelled = true;
    };
  }, [testSet]);

  const allAnswered = questions.length > 0 && Object.keys(answers).length === questions.length;
  const score = questions.filter((q, i) => answers[i] === q.correct).length;
  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const missedTopics = questions
    .filter((q, i) => i in answers && answers[i] !== q.correct)
    .map((q) => q.reviewSlug)
    .filter((slug, i, arr) => arr.indexOf(slug) === i);

  const topicScores = questions.reduce<Record<string, { correct: number; total: number }>>(
    (acc, q, i) => {
      const slug = q.reviewSlug;
      if (!acc[slug]) acc[slug] = { correct: 0, total: 0 };
      acc[slug].total++;
      if (answers[i] === q.correct) acc[slug].correct++;
      return acc;
    },
    {}
  );

  const saveResult = useCallback(async () => {
    setSaving(true);
    setSaveError(null);
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setSaveError("Not signed in — result not saved.");
        return;
      }
      const { error } = await supabase.from("master_test_results").insert({
        user_id: user.id,
        subject: testSet.subject,
        variant_index: variantIndex,
        score,
        total: questions.length,
        missed_topics: missedTopics,
        topic_scores: topicScores,
        question_responses: questions.map((q, i) => ({
          question: q.question,
          chosen: answers[i],
          correct: q.correct,
          chosen_text: q.options[answers[i]],
          correct_text: q.options[q.correct],
          explanation: q.explanation,
          reviewSlug: q.reviewSlug,
        })),
      });
      if (error) {
        setSaveError(error.message);
      } else {
        setSaved(true);
      }
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setSaving(false);
    }
  }, [testSet.subject, variantIndex, score, questions, answers, missedTopics, topicScores]);

  function toggleFlag(qi: number) {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(qi)) next.delete(qi);
      else next.add(qi);
      return next;
    });
  }

  function handleSelect(qi: number, oi: number) {
    if (phase === "submitted") return;
    setAnswers((prev) => ({ ...prev, [qi]: oi }));
  }

  async function handleSubmit() {
    if (!allAnswered) return;
    setPhase("submitted");
    await saveResult();
  }

  function handleRetry() {
    const idx = (variantIndex + 1) % testSet.variants.length;
    setVariantIndex(idx);
    setQuestions(testSet.variants[idx]);
    setAnswers({});
    setPhase("answering");
    setSaved(false);
    setFlagged(new Set());
    scrollToY(0, true);
  }

  if (questions.length === 0) {
    return <div className="text-ink-muted text-sm">Loading test...</div>;
  }

  const answeredCount = Object.keys(answers).length;
  const questionStates: QuestionState[] = questions.map((q, i) =>
    phase === "submitted"
      ? answers[i] === q.correct
        ? "correct"
        : "incorrect"
      : i in answers
      ? "answered"
      : "unanswered"
  );

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8 lg:items-start">
      <div className="space-y-5">
      {/* Questions */}
      {questions.map((q, qi) => (
        <QuestionCard
          key={qi}
          q={q}
          index={qi}
          total={questions.length}
          chosen={answers[qi]}
          onSelect={(oi) => handleSelect(qi, oi)}
          submitted={phase === "submitted"}
          flagged={flagged.has(qi)}
          onToggleFlag={() => toggleFlag(qi)}
          revealCorrect={false}
          explainWrong={false}
        />
      ))}

      {/* Sticky submit bar */}
      {phase === "answering" && (
        <div className="lg:hidden sticky bottom-6 z-10 flex items-center justify-between bg-panel shadow-card border border-line rounded-card px-5 py-4">
          <div>
            <span className="text-sm text-ink-muted">
              {answeredCount} of {questions.length} answered
            </span>
            {answeredCount > 0 && answeredCount < questions.length && (
              <div className="mt-1 h-1 w-40 bg-line rounded-full overflow-hidden">
                <div
                  className="h-full bg-tint-active rounded-full transition-all"
                  style={{ width: `${(answeredCount / questions.length) * 100}%` }}
                />
              </div>
            )}
          </div>
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-tag text-sm font-medium bg-primary hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed text-on-solid transition-colors"
          >
            Submit test
          </button>
        </div>
      )}

      {/* Results panel */}
      {phase === "submitted" && (
        <div id="results" className="scroll-mt-24 rounded-card border border-line bg-subtle p-6 space-y-6">
          {/* Score */}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-3xl font-bold text-ink">
                {score}/{questions.length}
                <span className="text-lg font-normal text-ink-muted ml-2">({pct}%)</span>
              </p>
              <p className={`text-sm font-medium mt-1 ${
                pct === 100 ? "text-success" : pct >= 80 ? "text-warning" : pct >= 60 ? "text-primary" : "text-danger"
              }`}>
                {pct === 100
                  ? "Perfect — GQ ready."
                  : pct >= 80
                  ? "Strong performance. Review the missed topics."
                  : pct >= 60
                  ? "Getting there. Revisit the weak areas before the real test."
                  : "More study needed. Work through the topics below."}
              </p>
            </div>
            {saveError ? (
              <p className="text-xs text-danger max-w-[180px] text-right">{saveError}</p>
            ) : (
              <p className="text-xs text-ink-soft mt-1">{saved ? "Saved" : saving ? "Saving..." : ""}</p>
            )}
          </div>

          {/* Score bar */}
          <div className="h-2 bg-line rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                pct >= 80 ? "bg-success" : pct >= 60 ? "bg-warning" : "bg-danger"
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>

          {/* Missed topics */}
          {missedTopics.length > 0 && (
            <div>
              <p className="text-xs text-ink-muted uppercase tracking-wide mb-3">
                Review these topics ({missedTopics.length} missed)
              </p>
              <div className="flex flex-wrap gap-2">
                {missedTopics.map((slug) => (
                  <Link
                    key={slug}
                    href={reviewHref(testSet.subject, slug)}
                    className="text-xs bg-panel border border-line hover:bg-subtle text-ink px-3 py-1.5 rounded-control transition-colors"
                  >
                    {slug.replace(/-/g, " ")}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-line">
            <button
              onClick={handleRetry}
              className="text-sm text-primary hover:text-primary transition-colors"
            >
              Retry →
            </button>
            <Link href="/test" className="text-sm text-ink-muted hover:text-ink transition-colors">
              Take another test →
            </Link>
          </div>
        </div>
      )}
      </div>

      {/* Sticky side panel (desktop) */}
      <aside className="hidden lg:block sticky top-24">
        <TestSidebar
          states={questionStates}
          submitted={phase === "submitted"}
          canSubmit={allAnswered}
          onSubmit={handleSubmit}
          flagged={flagged}
          score={score}
          finishHref="/test"
        />
      </aside>
    </div>
  );
}
