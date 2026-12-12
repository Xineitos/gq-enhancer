"use server";

// Server actions that grade and save the legacy fixed-variant tests (lib/tests/*).
// The browser only sends which test it took and the option it chose for each question;
// the test set is loaded and graded here and the result is written with the service-role
// client. Students have no INSERT policy on the results tables (migration 019), so a
// result can't be forged from the browser.

import { getAuthUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { canAccessSubject } from "@/lib/paths/access";
import { canAccessTopicOrCustom } from "@/lib/custom-master-paths";
import { hasTopicPool } from "@/lib/pools/remaining";
import { getTestBySlug } from "@/lib/tests";
import { javascriptMasterTest } from "@/lib/tests/master-javascript";
import { reactMasterTest } from "@/lib/tests/master-react";
import { combinedMasterTest } from "@/lib/tests/master-combined";
import type { MasterTestSet, TestQuestion } from "@/lib/tests/types";

export type LegacySaveResult =
  | { status: "saved"; score: number; total: number }
  | { status: "error"; message: string };

const MASTER_SETS: Record<MasterTestSet["subject"], MasterTestSet> = {
  javascript: javascriptMasterTest,
  react: reactMasterTest,
  combined: combinedMasterTest,
};

/** One chosen option index per question, each within that question's options. Throws on bad input. */
function validateAnswers(questions: TestQuestion[], answers: unknown): number[] {
  if (!Array.isArray(answers) || answers.length !== questions.length) {
    throw new Error("Answer every question before submitting.");
  }
  return answers.map((a, i) => {
    if (typeof a !== "number" || !Number.isInteger(a) || a < 0 || a >= questions[i].options.length) {
      throw new Error("Invalid answer submitted.");
    }
    return a;
  });
}

function pickVariant<T>(variants: readonly T[], variantIndex: unknown): T {
  if (typeof variantIndex !== "number" || !Number.isInteger(variantIndex) || variantIndex < 0 || variantIndex >= variants.length) {
    throw new Error("Unknown test variant.");
  }
  return variants[variantIndex];
}

function grade(questions: TestQuestion[], chosen: number[]) {
  const score = questions.filter((q, i) => chosen[i] === q.correct).length;
  const missedTopics = questions
    .filter((q, i) => chosen[i] !== q.correct)
    .map((q) => q.reviewSlug)
    .filter((slug, i, arr) => arr.indexOf(slug) === i);
  const topicScores = questions.reduce<Record<string, { correct: number; total: number }>>((acc, q, i) => {
    const slug = q.reviewSlug;
    if (!acc[slug]) acc[slug] = { correct: 0, total: 0 };
    acc[slug].total++;
    if (chosen[i] === q.correct) acc[slug].correct++;
    return acc;
  }, {});
  const questionResponses = questions.map((q, i) => ({
    question: q.question,
    chosen: chosen[i],
    correct: q.correct,
    chosen_text: q.options[chosen[i]],
    correct_text: q.options[q.correct],
    explanation: q.explanation,
    reviewSlug: q.reviewSlug,
  }));
  return { score, total: questions.length, missedTopics, topicScores, questionResponses };
}

/** Grade and save a fixed topic test (topics without a question pool). */
export async function submitLegacyTopicTest(
  subject: string,
  topicSlug: string,
  variantIndex: number,
  answers: number[]
): Promise<LegacySaveResult> {
  try {
    const user = await getAuthUser();
    if (!user) return { status: "error", message: "Not signed in — result not saved." };
    if (typeof subject !== "string" || typeof topicSlug !== "string") throw new Error("Unknown test.");

    const testSet = getTestBySlug(subject, topicSlug);
    if (!testSet) throw new Error("Unknown test.");
    // Same rules as the topic test page: visible to the student, and not a pool topic
    // (pool topics are graded by lib/pools/actions.ts).
    const [allowed, usePool] = await Promise.all([
      canAccessTopicOrCustom(user.id, subject, topicSlug),
      hasTopicPool(user.id, subject, topicSlug),
    ]);
    if (!allowed || usePool) throw new Error("This test is not available.");

    const questions = pickVariant(testSet.variants, variantIndex);
    const chosen = validateAnswers(questions, answers);
    const { score, total, questionResponses } = grade(questions, chosen);

    const { error } = await createAdminClient().from("topic_test_results").insert({
      user_id: user.id,
      subject,
      topic_slug: topicSlug,
      variant_index: variantIndex,
      score,
      total,
      question_responses: questionResponses,
    });
    if (error) throw new Error(error.message);
    return { status: "saved", score, total };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Could not save the result" };
  }
}

/** Grade and save a fixed master test (/test/javascript, /test/react, /test/master). */
export async function submitLegacyMasterTest(
  subject: MasterTestSet["subject"],
  variantIndex: number,
  answers: number[]
): Promise<LegacySaveResult> {
  try {
    const user = await getAuthUser();
    if (!user) return { status: "error", message: "Not signed in — result not saved." };

    if (typeof subject !== "string" || !Object.hasOwn(MASTER_SETS, subject)) throw new Error("Unknown test.");
    const testSet = MASTER_SETS[subject];
    // Same rules as the master test pages.
    const allowed =
      subject === "combined"
        ? (await canAccessSubject(user.id, "javascript")) && (await canAccessSubject(user.id, "react"))
        : await canAccessSubject(user.id, subject);
    if (!allowed) throw new Error("This test is not available.");

    const questions = pickVariant(testSet.variants, variantIndex);
    const chosen = validateAnswers(questions, answers);
    const { score, total, missedTopics, topicScores, questionResponses } = grade(questions, chosen);

    const { error } = await createAdminClient().from("master_test_results").insert({
      user_id: user.id,
      subject,
      variant_index: variantIndex,
      score,
      total,
      missed_topics: missedTopics,
      topic_scores: topicScores,
      question_responses: questionResponses,
    });
    if (error) throw new Error(error.message);
    return { status: "saved", score, total };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Could not save the result" };
  }
}
