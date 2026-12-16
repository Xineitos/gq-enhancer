"use server";

// Lesson progress (Quick check answers, Challenge me solves) and the Daily review, stored per student
// (migration 023). Everything goes through the server with the service role; answers are marked here,
// against the lesson's own data, never trusted from the browser. Before migration 023 runs, reads
// return null / empty and writes quietly do nothing, so lessons fall back to this-visit-only progress.

import { getAuthUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { LESSON_EXTRAS } from "@/lib/lessons/extras";
import { getLessonBySlug } from "@/lib/lessons";
import { getTopicBySlug, type Subject } from "@/lib/topics/data";

/** Days until a question comes back, by Leitner box (0 = due now). A miss always returns to box 0. */
const INTERVAL_DAYS = [0, 3, 7, 16, 35, 90];
const MAX_BOX = INTERVAL_DAYS.length - 1;
const REVIEW_SIZE = 10;
const DAY = 24 * 60 * 60 * 1000;

const dueIn = (box: number) => new Date(Date.now() + INTERVAL_DAYS[box] * DAY).toISOString();

function checkOf(lessonKey: string, concept: number, question: number) {
  return LESSON_EXTRAS[lessonKey]?.[concept]?.checks?.[question];
}

const validIndex = (n: unknown, max = 200) => Number.isInteger(n) && (n as number) >= 0 && (n as number) < max;

export interface LessonProgress {
  /** concept → question → picked option (shown order = stored order) */
  quiz: Record<number, Record<number, number>>;
  /** concept → solved challenge indexes */
  challenges: Record<number, number[]>;
}

/** The signed-in student's saved progress for one lesson, or null if it can't be read. */
export async function getLessonProgress(lessonKey: string): Promise<LessonProgress | null> {
  try {
    const user = await getAuthUser();
    if (!user || !LESSON_EXTRAS[lessonKey]) return null;
    const admin = createAdminClient();
    const [answers, solves] = await Promise.all([
      admin.from("lesson_check_answers").select("concept, question, picked").eq("user_id", user.id).eq("lesson_key", lessonKey),
      admin.from("lesson_challenge_solves").select("concept, challenge").eq("user_id", user.id).eq("lesson_key", lessonKey),
    ]);
    if (answers.error || solves.error) return null;
    const quiz: LessonProgress["quiz"] = {};
    for (const a of answers.data ?? []) {
      if (a.picked === null || !checkOf(lessonKey, a.concept, a.question)) continue;
      (quiz[a.concept] ??= {})[a.question] = a.picked;
    }
    const challenges: LessonProgress["challenges"] = {};
    for (const s of solves.data ?? []) (challenges[s.concept] ??= []).push(s.challenge);
    return { quiz, challenges };
  } catch {
    return null;
  }
}

/**
 * Save a Quick check answer from the lesson. A wrong answer goes into the daily review straight away;
 * a first right answer comes back in a few days. Re-answering a question that's already scheduled
 * doesn't push it out further — only the daily review does that.
 */
export async function saveQuickCheckAnswer(lessonKey: string, concept: number, question: number, picked: number): Promise<{ ok: boolean; correct?: boolean }> {
  try {
    const user = await getAuthUser();
    const check = checkOf(lessonKey, concept, question);
    if (!user || !check || !validIndex(picked, check.options.length)) return { ok: false };
    const correct = picked === check.correct;
    const admin = createAdminClient();
    const { data: prev, error: readErr } = await admin
      .from("lesson_check_answers")
      .select("box")
      .eq("user_id", user.id)
      .eq("lesson_key", lessonKey)
      .eq("concept", concept)
      .eq("question", question)
      .maybeSingle();
    if (readErr) return { ok: false };
    const schedule = !correct
      ? { box: 0, due_at: new Date().toISOString() }
      : !prev || prev.box === 0
      ? { box: 1, due_at: dueIn(1) }
      : {}; // already climbing the boxes: leave its schedule alone
    const { error } = await admin.from("lesson_check_answers").upsert(
      { user_id: user.id, lesson_key: lessonKey, concept, question, picked, correct, answered_at: new Date().toISOString(), ...schedule },
      { onConflict: "user_id,lesson_key,concept,question" }
    );
    return { ok: !error, correct };
  } catch {
    return { ok: false };
  }
}

/** "Try again" in a lesson: clear the shown answers for one concept (the review schedule stays). */
export async function clearQuickCheck(lessonKey: string, concept: number): Promise<void> {
  try {
    const user = await getAuthUser();
    if (!user || !LESSON_EXTRAS[lessonKey] || !validIndex(concept)) return;
    await createAdminClient()
      .from("lesson_check_answers")
      .update({ picked: null })
      .eq("user_id", user.id)
      .eq("lesson_key", lessonKey)
      .eq("concept", concept);
  } catch {}
}

/** Record a fixed "Challenge me" exercise. */
export async function saveChallengeSolve(lessonKey: string, concept: number, challenge: number): Promise<void> {
  try {
    const user = await getAuthUser();
    if (!user || !LESSON_EXTRAS[lessonKey]?.[concept]?.challenges?.[challenge]) return;
    await createAdminClient()
      .from("lesson_challenge_solves")
      .upsert({ user_id: user.id, lesson_key: lessonKey, concept, challenge }, { onConflict: "user_id,lesson_key,concept,challenge", ignoreDuplicates: true });
  } catch {}
}

export interface ReviewCard {
  lessonKey: string;
  concept: number;
  question: number;
  q: string;
  options: string[];
  correct: number;
  why: string;
  lessonTitle: string;
  heading: string;
  href: string;
  /** true when the last answer to it was wrong (it's back for another go) */
  missed: boolean;
}

/** Today's review: up to 10 due questions (missed ones first), plus how many are due in total. */
export async function getDailyReview(): Promise<{ ok: boolean; cards: ReviewCard[]; due: number; total: number }> {
  try {
    const user = await getAuthUser();
    if (!user) return { ok: false, cards: [], due: 0, total: 0 };
    const admin = createAdminClient();
    const now = new Date().toISOString();
    const [dueRes, totalRes] = await Promise.all([
      admin
        .from("lesson_check_answers")
        .select("lesson_key, concept, question, box, correct", { count: "exact" })
        .eq("user_id", user.id)
        .lte("due_at", now)
        .order("box", { ascending: true })
        .order("due_at", { ascending: true })
        .limit(REVIEW_SIZE * 3),
      admin.from("lesson_check_answers").select("question", { count: "exact", head: true }).eq("user_id", user.id),
    ]);
    if (dueRes.error) return { ok: false, cards: [], due: 0, total: 0 };
    const cards: ReviewCard[] = [];
    for (const r of dueRes.data ?? []) {
      if (cards.length >= REVIEW_SIZE) break;
      const check = checkOf(r.lesson_key, r.concept, r.question);
      if (!check) continue; // the question no longer exists
      const [subject, slug] = r.lesson_key.split("/");
      const lesson = getLessonBySlug(subject, slug);
      cards.push({
        lessonKey: r.lesson_key,
        concept: r.concept,
        question: r.question,
        q: check.q,
        options: check.options,
        correct: check.correct,
        why: check.why,
        lessonTitle: getTopicBySlug(subject as Subject, slug)?.title ?? lesson?.title ?? slug,
        heading: lesson?.sections[r.concept]?.heading ?? "",
        href: `/topics/${subject}/${slug}?review=${r.concept}`,
        missed: !r.correct,
      });
    }
    return { ok: true, cards, due: dueRes.count ?? cards.length, total: totalRes.count ?? 0 };
  } catch {
    return { ok: false, cards: [], due: 0, total: 0 };
  }
}

/** How many questions are due today (for the dashboard), or null before migration 023. */
export async function dueReviewCount(): Promise<number | null> {
  try {
    const user = await getAuthUser();
    if (!user) return null;
    const { count, error } = await createAdminClient()
      .from("lesson_check_answers")
      .select("question", { count: "exact", head: true })
      .eq("user_id", user.id)
      .lte("due_at", new Date().toISOString());
    return error ? null : count ?? 0;
  } catch {
    return null;
  }
}

/** Answer a daily-review question: right moves it up a box (comes back later), wrong resets it to tomorrow. */
export async function answerReview(lessonKey: string, concept: number, question: number, picked: number): Promise<{ ok: boolean; correct?: boolean; nextInDays?: number }> {
  try {
    const user = await getAuthUser();
    const check = checkOf(lessonKey, concept, question);
    if (!user || !check || !validIndex(picked, check.options.length)) return { ok: false };
    const correct = picked === check.correct;
    const admin = createAdminClient();
    const { data: prev, error: readErr } = await admin
      .from("lesson_check_answers")
      .select("box, reviews")
      .eq("user_id", user.id)
      .eq("lesson_key", lessonKey)
      .eq("concept", concept)
      .eq("question", question)
      .maybeSingle();
    if (readErr || !prev) return { ok: false };
    const box = correct ? Math.min(prev.box + 1, MAX_BOX) : 0;
    // A miss comes back tomorrow (not straight away, so today's session can finish).
    const due_at = correct ? dueIn(box) : new Date(Date.now() + DAY).toISOString();
    const { error } = await admin
      .from("lesson_check_answers")
      .update({ box, due_at, correct, reviews: (prev.reviews ?? 0) + 1 })
      .eq("user_id", user.id)
      .eq("lesson_key", lessonKey)
      .eq("concept", concept)
      .eq("question", question);
    return { ok: !error, correct, nextInDays: correct ? INTERVAL_DAYS[box] : 1 };
  } catch {
    return { ok: false };
  }
}
