"use server";

// A student's own past test attempt, for the profile Test history pop-up: each question with what
// they chose and a "Review this" link to the lesson section (and term) it covers. Topic tests also
// show the right answer and explanation, like their results screen; master tests keep them hidden.

import { getAuthUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { reviewTarget } from "@/lib/lessons/review-target";
import type { ReviewTarget } from "@/lib/lessons/review-href";
import { getTopicBySlug, type Subject } from "@/lib/topics/data";

export interface AttemptQuestion {
  question: string;
  options: string[];
  chosen: number;
  isCorrect: boolean;
  /** Topic tests only */
  correct?: number;
  explanation?: string;
  /** Master tests: the topic the question belongs to */
  topicTitle?: string;
  review?: ReviewTarget;
}

export type AttemptResult = { ok: true; master: boolean; questions: AttemptQuestion[] } | { ok: false; message: string };

interface StoredResponse {
  question_id?: string;
  question: string;
  options: string[];
  chosen: number;
  correct: number;
  explanation?: string;
  reviewSlug?: string;
}

export async function getMyAttempt(kind: "Topic" | "Master", resultId: string): Promise<AttemptResult> {
  try {
    const user = await getAuthUser();
    if (!user) return { ok: false, message: "Not signed in" };
    const admin = createAdminClient();
    const master = kind === "Master";
    const table = master ? "master_test_results" : "topic_test_results";
    const { data: row, error } = await admin
      .from(table)
      .select(master ? "subject, question_responses" : "subject, topic_slug, question_responses")
      .eq("id", resultId)
      .eq("user_id", user.id) // only their own attempts
      .maybeSingle();
    if (error) return { ok: false, message: error.message };
    if (!row) return { ok: false, message: "Test not found" };
    const r = row as unknown as { subject: string; topic_slug?: string; question_responses: StoredResponse[] | null };
    const responses = Array.isArray(r.question_responses) ? r.question_responses : [];
    if (!responses.length) return { ok: false, message: "This test was taken before answers were saved, so there's nothing to show." };

    // Each question's lesson section (and, for master tests, its topic) comes from the pool.
    const ids = responses.map((q) => q.question_id).filter((x): x is string => !!x);
    const pool = new Map<string, { subject: string; topic_slug: string; section: string | null }>();
    if (ids.length) {
      const { data } = await admin.from("pool_questions").select("id, subject, topic_slug, section").in("id", ids);
      for (const p of data ?? []) pool.set(p.id as string, p as { subject: string; topic_slug: string; section: string | null });
    }

    const questions = responses.map((q): AttemptQuestion => {
      const p = q.question_id ? pool.get(q.question_id) : undefined;
      const subject = p?.subject ?? r.subject;
      const slug = p?.topic_slug ?? (master ? q.reviewSlug : r.topic_slug) ?? "";
      const isCorrect = q.chosen === q.correct;
      const out: AttemptQuestion = { question: q.question, options: q.options ?? [], chosen: q.chosen, isCorrect };
      if (!master) {
        out.correct = q.correct;
        out.explanation = q.explanation;
      } else {
        out.topicTitle = getTopicBySlug(subject as Subject, slug)?.title ?? slug.replace(/-/g, " ");
      }
      if (!isCorrect && slug) {
        // Same rule as the results screen: master links are chosen from the question text alone.
        const texts = master ? [q.question] : [q.question, q.options?.[q.correct], q.explanation];
        out.review = reviewTarget(subject, slug, p?.section, texts);
      }
      return out;
    });
    return { ok: true, master, questions };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Could not load the test" };
  }
}
