"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import type { TestQuestion } from "@/lib/tests/types";
import { createClient } from "@/lib/supabase/client";
import QuestionCard from "@/components/question-card";
import TestSidebar, { type QuestionState } from "@/components/test-sidebar";

interface Props {
  variants: [TestQuestion[], TestQuestion[], TestQuestion[]];
  subject: string;
  topicSlug: string;
  topicTitle: string;
}

type Phase = "answering" | "submitted";

export default function TopicTest({ variants, subject, topicSlug, topicTitle }: Props) {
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
      let idx = Math.floor(Math.random() * variants.length);
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data } = await supabase
            .from("topic_test_results")
            .select("variant_index")
            .eq("user_id", user.id)
            .eq("subject", subject)
            .eq("topic_slug", topicSlug)
            .not("variant_index", "is", null)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();
          if (data?.variant_index != null) {
            idx = (data.variant_index + 1) % variants.length;
          }
        }
      } catch {
        // fall back to the random pick
      }
      if (cancelled) return;
      setVariantIndex(idx);
      setQuestions(variants[idx]);
    })();
    return () => {
      cancelled = true;
    };
  }, [variants, subject, topicSlug]);

  const allAnswered = questions.length > 0 && Object.keys(answers).length === questions.length;
  const score = questions.filter((q, i) => answers[i] === q.correct).length;

  const missedTopics = questions
    .filter((q, i) => i in answers && answers[i] !== q.correct)
    .map((q) => q.reviewSlug)
    .filter((slug, i, arr) => arr.indexOf(slug) === i);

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
      const { error } = await supabase.from("topic_test_results").insert({
        user_id: user.id,
        subject,
        topic_slug: topicSlug,
        variant_index: variantIndex,
        score,
        total: questions.length,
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
  }, [subject, topicSlug, variantIndex, score, questions, answers]);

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

  if (questions.length === 0) {
    return <div className="text-ink-muted text-sm">Loading test...</div>;
  }

  const pct = Math.round((score / questions.length) * 100);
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
          topicLabel={topicTitle}
          flagged={flagged.has(qi)}
          onToggleFlag={() => toggleFlag(qi)}
          revealCorrect={true}
          explainWrong={true}
        />
      ))}

      {/* Submit bar */}
      {phase === "answering" && (
        <div className="lg:hidden sticky bottom-6 z-10 flex items-center justify-between bg-panel shadow-card border border-line rounded-card px-5 py-4">
          <span className="text-sm text-ink-muted">
            {Object.keys(answers).length} of {questions.length} answered
          </span>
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
        <div id="results" className="scroll-mt-24 rounded-card border border-line bg-subtle p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-ink">
                {score}/{questions.length}
                <span className="text-base font-normal text-ink-muted ml-2">({pct}%)</span>
              </p>
              <p className={`text-sm font-medium mt-1 ${
                pct === 100 ? "text-success" : pct >= 80 ? "text-warning" : "text-danger"
              }`}>
                {pct === 100 ? "Perfect score!" : pct >= 80 ? "Good — almost there." : "Review the lesson before the master test."}
              </p>
            </div>
            <div className="text-right">
              {saveError ? (
                <p className="text-xs text-danger max-w-[180px] text-right">{saveError}</p>
              ) : (
                <p className="text-xs text-ink-muted">
                  {saved ? "Result saved" : saving ? "Saving..." : ""}
                </p>
              )}
            </div>
          </div>

          {missedTopics.length > 0 && (
            <div>
              <p className="text-xs text-ink-muted uppercase tracking-wide mb-2">Review these topics</p>
              <div className="flex flex-wrap gap-2">
                {missedTopics.map((slug) => (
                  <Link
                    key={slug}
                    href={`/topics/${subject}/${slug}`}
                    className="text-xs bg-panel border border-line hover:bg-subtle text-ink px-3 py-1.5 rounded-control transition-colors"
                  >
                    {slug.replace(/-/g, " ")}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2 border-t border-line">
            <Link
              href={`/topics/${subject}/${topicSlug}`}
              className="text-sm text-ink-muted hover:text-ink transition-colors"
            >
              ← Back to Lesson
            </Link>
            <button
              onClick={() => {
                const idx = (variantIndex + 1) % variants.length;
                setVariantIndex(idx);
                setQuestions(variants[idx]);
                setAnswers({});
                setPhase("answering");
                setSaved(false);
                setFlagged(new Set());
              }}
              className="text-sm text-primary hover:text-primary transition-colors"
            >
              Retry with different variant →
            </button>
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
          finishHref={`/topics/${subject}/${topicSlug}`}
        />
      </aside>
    </div>
  );
}
