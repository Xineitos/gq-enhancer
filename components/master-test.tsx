"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import type { TestQuestion, MasterTestSet } from "@/lib/tests/types";
import { createClient } from "@/lib/supabase/client";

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
  }, [testSet.subject, variantIndex, score, questions.length]);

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (questions.length === 0) {
    return <div className="text-gray-500 text-sm">Loading test...</div>;
  }

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-6">
      {/* Questions */}
      {questions.map((q, qi) => {
        const chosen = answers[qi];
        const hasAnswered = qi in answers;
        const isSubmitted = phase === "submitted";
        const isCorrect = hasAnswered && chosen === q.correct;

        return (
          <div
            key={qi}
            className={`rounded-2xl border p-6 transition-colors ${
              isSubmitted
                ? isCorrect
                  ? "border-green-500/40 bg-green-500/5"
                  : hasAnswered
                  ? "border-red-500/40 bg-red-500/5"
                  : "border-gray-700 bg-gray-800/50"
                : hasAnswered
                ? "border-indigo-500/40 bg-gray-800/50"
                : "border-gray-700 bg-gray-800/50"
            }`}
          >
            {/* Number + question */}
            <div className="flex items-start gap-3 mb-4">
              <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold mt-0.5 ${
                isSubmitted
                  ? isCorrect
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                  : hasAnswered
                  ? "bg-indigo-500/20 text-indigo-400"
                  : "bg-gray-700 text-gray-300"
              }`}>
                {qi + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm leading-relaxed font-medium">{q.question}</p>
                {isSubmitted && (
                  <span className="text-xs text-gray-600 mt-1 inline-block">
                    {q.reviewSlug.replace(/-/g, " ")}
                  </span>
                )}
              </div>
            </div>

            {/* Code block */}
            {q.code && (
              <pre className="ml-10 mb-4 bg-gray-900 border border-gray-700 rounded-xl p-4 overflow-x-auto">
                <code className="text-xs text-gray-100 font-mono leading-relaxed whitespace-pre">
                  {q.code}
                </code>
              </pre>
            )}

            {/* Options */}
            <div className="space-y-2 ml-10">
              {q.options.map((opt, oi) => {
                let style = "border-gray-600 bg-gray-800 text-gray-300 hover:border-gray-400 hover:text-white hover:bg-gray-700 cursor-pointer";

                if (isSubmitted) {
                  if (oi === chosen && isCorrect) {
                    style = "border-green-500 bg-green-500/15 text-green-300 cursor-default";
                  } else if (oi === chosen && !isCorrect) {
                    style = "border-red-500 bg-red-500/15 text-red-300 cursor-default";
                  } else {
                    style = "border-gray-700 bg-gray-800/30 text-gray-600 cursor-default opacity-40";
                  }
                } else if (oi === chosen) {
                  style = "border-indigo-400 bg-indigo-500/15 text-indigo-200 cursor-pointer";
                }

                return (
                  <button
                    key={oi}
                    onClick={() => handleSelect(qi, oi)}
                    disabled={isSubmitted}
                    className={`w-full text-left text-sm px-4 py-2.5 rounded-xl border transition-all ${style}`}
                  >
                    <span className="font-mono text-xs mr-2 opacity-60">
                      {String.fromCharCode(65 + oi)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Explanation — only shown for correct answers */}
            {isSubmitted && isCorrect && (
              <div className="ml-10 mt-4 text-sm leading-relaxed px-4 py-3 rounded-xl bg-green-500/10 text-green-200">
                <span className="font-semibold mr-1 text-green-400">Correct.</span>
                {q.explanation}
              </div>
            )}
            {isSubmitted && !isCorrect && hasAnswered && (
              <div className="ml-10 mt-4 text-sm px-4 py-3 rounded-xl bg-red-500/10 text-red-300">
                <span className="font-semibold">Incorrect.</span> Review this topic to find the right answer.
              </div>
            )}
          </div>
        );
      })}

      {/* Sticky submit bar */}
      {phase === "answering" && (
        <div className="sticky bottom-6 z-10 flex items-center justify-between bg-gray-900/95 backdrop-blur border border-gray-700 rounded-2xl px-5 py-4">
          <div>
            <span className="text-sm text-gray-400">
              {answeredCount} of {questions.length} answered
            </span>
            {answeredCount > 0 && answeredCount < questions.length && (
              <div className="mt-1 h-1 w-40 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all"
                  style={{ width: `${(answeredCount / questions.length) * 100}%` }}
                />
              </div>
            )}
          </div>
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors"
          >
            Submit Test
          </button>
        </div>
      )}

      {/* Results panel */}
      {phase === "submitted" && (
        <div className="rounded-2xl border border-gray-700 bg-gray-800/50 p-6 space-y-6">
          {/* Score */}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-3xl font-bold text-white">
                {score}/{questions.length}
                <span className="text-lg font-normal text-gray-400 ml-2">({pct}%)</span>
              </p>
              <p className={`text-sm font-medium mt-1 ${
                pct === 100 ? "text-green-400" : pct >= 80 ? "text-yellow-400" : pct >= 60 ? "text-orange-400" : "text-red-400"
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
              <p className="text-xs text-red-400 max-w-[180px] text-right">{saveError}</p>
            ) : (
              <p className="text-xs text-gray-600 mt-1">{saved ? "Saved" : saving ? "Saving..." : ""}</p>
            )}
          </div>

          {/* Score bar */}
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-yellow-500" : "bg-red-500"
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>

          {/* Missed topics */}
          {missedTopics.length > 0 && (
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">
                Review these topics ({missedTopics.length} missed)
              </p>
              <div className="flex flex-wrap gap-2">
                {missedTopics.map((slug) => (
                  <Link
                    key={slug}
                    href={reviewHref(testSet.subject, slug)}
                    className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {slug.replace(/-/g, " ")}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-gray-700">
            <button
              onClick={handleRetry}
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Retry →
            </button>
            <Link href="/test" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              Take another test →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
