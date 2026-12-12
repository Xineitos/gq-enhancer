"use server";

// Server actions for pool-based topic tests. Every action verifies the signed-in user,
// then uses the service-role client — students never read pool tables directly, so correct
// answers never reach the browser before a test is submitted.

import { getAuthUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { pathIncludesTopic } from "@/lib/pools/path-topics";
import { canAccessMasterTest, canAccessTopicOrCustom } from "@/lib/custom-master-paths";
import {
  testSizeFor,
  availableQuestionIds,
  drawTest,
  gradeQuestion,
  optionOrder,
  toClientQuestion,
  type ClientQuestion,
  type GradedQuestion,
  type PoolQuestionRow,
} from "./engine";
import { getMasterSpec, slugify } from "./master";
import { getTopicBySlug, type Subject } from "@/lib/topics/data";
import { shuffle } from "./engine";

export type StartResult =
  | { status: "ready"; sessionId: string; questions: ClientQuestion[]; answers: Record<number, number> }
  | { status: "exhausted" }      // every question in the pool has been used — admin reset needed
  | { status: "unavailable" }    // no pool exists for this topic
  | { status: "error"; message: string };

export type SubmitResult =
  | { status: "submitted"; score: number; total: number; questions: GradedQuestion[] }
  | { status: "error"; message: string };

interface SessionRow {
  id: string;
  user_id: string;
  subject: string;
  topic_slug: string;
  question_ids: string[];
  option_orders: number[][];
  answers: Record<string, number>;
  submitted_at: string | null;
  path_id?: string | null;
}

// Rows carry the learning path a topic test was taken from. If migration 014 hasn't been run yet
// the column doesn't exist, so retry without it rather than failing the test.
const missingPathColumn = (e: { message?: string } | null) => !!e?.message && e.message.includes("path_id");

const QUESTION_COLUMNS = "id, question, code, options, correct, explanation, subject, topic_slug";

async function requireUserId(): Promise<string> {
  const user = await getAuthUser();
  if (!user) throw new Error("Not signed in");
  return user.id;
}

/** True when any of these questions has been retired since it was drawn. */
async function hasRetired(admin: ReturnType<typeof createAdminClient>, ids: string[]): Promise<boolean> {
  if (ids.length === 0) return false;
  const { data, error } = await admin.from("pool_questions").select("id").in("id", ids).eq("status", "retired").limit(1);
  if (error) throw new Error(error.message);
  return (data ?? []).length > 0;
}

async function loadQuestions(
  admin: ReturnType<typeof createAdminClient>,
  ids: string[]
): Promise<Map<string, PoolQuestionRow>> {
  const { data, error } = await admin.from("pool_questions").select(QUESTION_COLUMNS).in("id", ids);
  if (error) throw new Error(error.message);
  return new Map((data as PoolQuestionRow[]).map((q) => [q.id, q]));
}

function answersFromJson(json: Record<string, number>): Record<number, number> {
  const out: Record<number, number> = {};
  for (const [k, v] of Object.entries(json ?? {})) out[Number(k)] = v;
  return out;
}

async function readyPayload(
  admin: ReturnType<typeof createAdminClient>,
  session: SessionRow,
  /** Questions already loaded by the caller (a freshly drawn test) — skips a second fetch */
  preloaded?: Map<string, PoolQuestionRow>
): Promise<StartResult> {
  const byId = preloaded ?? (await loadQuestions(admin, session.question_ids));
  const isMaster = session.topic_slug.startsWith("master:");
  const questions = session.question_ids.map((id, i) => {
    const q = byId.get(id);
    if (!q) throw new Error(`Question ${id} is missing from the pool`);
    const c = toClientQuestion(q, session.option_orders[i]);
    if (isMaster) c.topic = topicInfo(q.subject, q.topic_slug);
    return c;
  });
  return { status: "ready", sessionId: session.id, questions, answers: answersFromJson(session.answers) };
}

function topicInfo(subject: string, slug: string) {
  return { subject, slug, title: getTopicBySlug(subject as Subject, slug)?.title ?? slug.replace(/-/g, " ") };
}


/**
 * Resume the student's open test for this topic, or draw a new one.
 * Drawn questions are only blocked once the test is submitted.
 */
export async function startTopicTest(subject: string, topicSlug: string, pathId?: string): Promise<StartResult> {
  try {
    // Master sessions share the sessions table ("master:<domain>"); they only go through startMasterTest.
    if (topicSlug.startsWith("master:")) return { status: "unavailable" };
    const userId = await requireUserId();
    if (!(await canAccessTopicOrCustom(userId, subject, topicSlug))) return { status: "unavailable" };
    const admin = createAdminClient();

    const openQuery = () =>
      admin
        .from("topic_test_sessions")
        .select("*")
        .eq("user_id", userId)
        .eq("subject", subject)
        .eq("topic_slug", topicSlug)
        .is("submitted_at", null)
        .maybeSingle();

    // Look for an open test and load what a new draw needs at the same time — one round trip
    // instead of two when the student is starting fresh.
    const [openRes, poolRes, historyRes, overridesRes] = await Promise.all([
      openQuery(),
      admin
        .from("pool_questions")
        .select("id")
        .eq("kind", "topic")
        .eq("subject", subject)
        .eq("topic_slug", topicSlug)
        .eq("status", "active"),
      admin
        .from("user_question_history")
        .select("question_id")
        .eq("user_id", userId)
        .eq("subject", subject)
        .eq("topic_slug", topicSlug),
      admin.from("user_question_overrides").select("question_id, mode").eq("user_id", userId),
    ]);
    if (openRes.error) throw new Error(openRes.error.message);
    if (openRes.data) {
      const open = openRes.data as SessionRow;
      // An unfinished test drawn before its pool was rewritten would show retired questions: drop it
      // and draw a fresh one (unsubmitted tests don't count as an attempt or block any questions).
      if (!(await hasRetired(admin, open.question_ids))) return readyPayload(admin, open);
      await admin.from("topic_test_sessions").delete().eq("id", open.id).is("submitted_at", null);
    }
    if (poolRes.error) throw new Error(poolRes.error.message);
    if (historyRes.error) throw new Error(historyRes.error.message);
    if (overridesRes.error) throw new Error(overridesRes.error.message);

    const pool = (poolRes.data ?? []).map((r) => r.id as string);
    if (pool.length === 0) return { status: "unavailable" };

    const overrides = (overridesRes.data ?? []) as { question_id: string; mode: "block" | "extra" }[];
    const blocked = overrides.filter((o) => o.mode === "block").map((o) => o.question_id);
    const extraIds = overrides.filter((o) => o.mode === "extra").map((o) => o.question_id);

    // Extras only count for this topic and must not be retired.
    let extras: string[] = [];
    if (extraIds.length > 0) {
      const { data, error } = await admin
        .from("pool_questions")
        .select("id")
        .in("id", extraIds)
        .eq("subject", subject)
        .eq("topic_slug", topicSlug)
        .neq("status", "retired");
      if (error) throw new Error(error.message);
      extras = (data ?? []).map((r) => r.id as string);
    }

    const available = availableQuestionIds({
      pool,
      extras,
      taken: (historyRes.data ?? []).map((r) => r.question_id as string),
      blocked,
    });

    // Fewer active questions than one test needs: the pool isn't ready (not "you used everything").
    if (pool.length + extras.length < testSizeFor(pool.length)) return { status: "unavailable" };
    const drawn = drawTest(available, testSizeFor(pool.length));
    if (!drawn) return { status: "exhausted" };

    const byId = await loadQuestions(admin, drawn);
    const orders = drawn.map((id) => optionOrder(byId.get(id)!.options.length));

    const row = { user_id: userId, subject, topic_slug: topicSlug, question_ids: drawn, option_orders: orders };
    const path = pathId && pathIncludesTopic(pathId, subject, topicSlug) ? pathId : null;
    const insertSession = (r: object) => admin.from("topic_test_sessions").insert(r).select("*").single();
    let { data: created, error: insertError } = await insertSession(path ? { ...row, path_id: path } : row);
    if (path && missingPathColumn(insertError)) ({ data: created, error: insertError } = await insertSession(row));

    if (insertError) {
      // Another tab started a test at the same moment — use that one.
      const { data: raced } = await openQuery();
      if (raced) return readyPayload(admin, raced as SessionRow);
      throw new Error(insertError.message);
    }

    return readyPayload(admin, created as SessionRow, byId);
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Could not start the test" };
  }
}

/** Save one answer so a refresh or another device picks up where the student left off. */
export async function saveTopicAnswer(sessionId: string, position: number, shownIndex: number): Promise<void> {
  const userId = await requireUserId();
  const admin = createAdminClient();
  const { data: session } = await admin
    .from("topic_test_sessions")
    .select("answers")
    .eq("id", sessionId)
    .eq("user_id", userId)
    .is("submitted_at", null)
    .maybeSingle();
  if (!session) return;
  const answers = { ...(session.answers as Record<string, number>), [String(position)]: shownIndex };
  await admin.from("topic_test_sessions").update({ answers }).eq("id", sessionId).is("submitted_at", null);
}

/**
 * Grade the test, block its questions for this student, and save the result.
 * `answers` are the student's picks (position → shown option index).
 */
export async function submitTopicTest(sessionId: string, answers: Record<number, number>): Promise<SubmitResult> {
  try {
    const userId = await requireUserId();
    const admin = createAdminClient();

    const { data: sessionData, error } = await admin
      .from("topic_test_sessions")
      .select("*")
      .eq("id", sessionId)
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!sessionData) throw new Error("Test not found");
    const session = sessionData as SessionRow;
    if (session.topic_slug.startsWith("master:")) throw new Error("Test not found");
    if (session.submitted_at) throw new Error("This test has already been submitted");

    const total = session.question_ids.length;
    for (let i = 0; i < total; i++) {
      if (typeof answers[i] !== "number") throw new Error("Answer every question before submitting");
    }

    const byId = await loadQuestions(admin, session.question_ids);
    const graded = session.question_ids.map((id, i) => gradeQuestion(byId.get(id)!, session.option_orders[i], answers[i]));
    const score = graded.filter((g) => g.chosen === g.correct).length;
    const submittedAt = new Date().toISOString();

    // Close the session first; the submitted_at guard stops a double submit.
    const { data: closed, error: closeError } = await admin
      .from("topic_test_sessions")
      .update({ submitted_at: submittedAt, score, total, answers })
      .eq("id", sessionId)
      .is("submitted_at", null)
      .select("id");
    if (closeError) throw new Error(closeError.message);
    if (!closed || closed.length === 0) throw new Error("This test has already been submitted");

    // Block the questions for this student.
    const historyWrite = admin.from("user_question_history").upsert(
      graded.map((g) => ({
        user_id: userId,
        question_id: g.id,
        subject: session.subject,
        topic_slug: session.topic_slug,
        session_id: sessionId,
        correct: g.chosen === g.correct,
        submitted_at: submittedAt,
      })),
      { onConflict: "user_id,question_id" }
    );

    // Save the result where the profile, dashboard and admin pages already read it.
    // Each response is a snapshot, so later edits to a question never change history.
    const result: Record<string, unknown> = {
      user_id: userId,
      subject: session.subject,
      topic_slug: session.topic_slug,
      score,
      total,
      variant_index: null,
      session_id: sessionId,
      question_responses: graded.map((g) => ({
        question_id: g.id,
        question: g.question,
        options: g.options,
        chosen: g.chosen,
        correct: g.correct,
        chosen_text: g.options[g.chosen],
        correct_text: g.options[g.correct],
        explanation: g.explanation,
        reviewSlug: session.topic_slug,
      })),
    };
    // Blocking the questions and saving the result don't depend on each other — do both at once.
    const [{ error: historyError }, firstInsert] = await Promise.all([
      historyWrite,
      admin.from("topic_test_results").insert(session.path_id ? { ...result, path_id: session.path_id } : result),
    ]);
    if (historyError) throw new Error(historyError.message);
    let resultError = firstInsert.error;
    if (session.path_id && missingPathColumn(resultError)) ({ error: resultError } = await admin.from("topic_test_results").insert(result));
    if (resultError) throw new Error(resultError.message);

    return { status: "submitted", score, total, questions: graded };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Could not submit the test" };
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Domain master tests — 40 questions drawn per topic quota from the master pool,
// blocked per student on submit (3 tests per student).
// ─────────────────────────────────────────────────────────────────────────────

export type MasterSubmitResult =
  | {
      status: "submitted";
      score: number;
      total: number;
      questions: GradedQuestion[];
      topicScores: { subject: string; slug: string; title: string; correct: number; total: number }[];
    }
  | { status: "error"; message: string };


export async function startMasterTest(pathId: string, domainSlug: string): Promise<StartResult> {
  try {
    const userId = await requireUserId();
    const spec = getMasterSpec(pathId, slugify(domainSlug));
    if (!spec || !(await canAccessMasterTest(userId, pathId, spec.domainSlug))) return { status: "unavailable" };
    const admin = createAdminClient();

    const openQuery = () =>
      admin.from("topic_test_sessions").select("*")
        .eq("user_id", userId).eq("subject", pathId).eq("topic_slug", spec.sessionTopic)
        .is("submitted_at", null).maybeSingle();
    // Open test check and the draw inputs in one parallel round trip.
    const [openRes, poolRes, historyRes, overridesRes] = await Promise.all([
      openQuery(),
      admin.from("pool_questions").select("id, subject, topic_slug").eq("kind", "master").eq("path_id", pathId).eq("status", "active"),
      admin.from("user_question_history").select("question_id").eq("user_id", userId).eq("subject", pathId).eq("topic_slug", spec.sessionTopic),
      admin.from("user_question_overrides").select("question_id").eq("user_id", userId).eq("mode", "block"),
    ]);
    if (openRes.error) throw new Error(openRes.error.message);
    if (openRes.data) {
      const open = openRes.data as SessionRow;
      // An unfinished test drawn before its pool was rewritten would show retired questions: drop it
      // and draw a fresh one (unsubmitted tests don't count as an attempt or block any questions).
      if (!(await hasRetired(admin, open.question_ids))) return readyPayload(admin, open);
      await admin.from("topic_test_sessions").delete().eq("id", open.id).is("submitted_at", null);
    }
    if (poolRes.error) throw new Error(poolRes.error.message);
    const taken = new Set((historyRes.data ?? []).map((r) => r.question_id as string));
    const blocked = new Set((overridesRes.data ?? []).map((r) => r.question_id as string));
    const pool = (poolRes.data ?? []) as { id: string; subject: string; topic_slug: string }[];
    if (pool.length === 0) return { status: "unavailable" };

    // A topic with fewer active questions than its quota (e.g. a lesson added before its master
    // questions) means the test isn't stocked yet — not that the student used everything.
    for (const t of spec.topics) {
      const stocked = pool.filter((q) => q.subject === t.subject && q.topic_slug === t.slug).length;
      if (stocked < t.quota) return { status: "unavailable" };
    }
    const drawn: string[] = [];
    for (const t of spec.topics) {
      const available = pool
        .filter((q) => q.subject === t.subject && q.topic_slug === t.slug && !taken.has(q.id) && !blocked.has(q.id))
        .map((q) => q.id);
      if (available.length < t.quota) return { status: "exhausted" };
      drawn.push(...shuffle(available).slice(0, t.quota));
    }
    const ordered = shuffle(drawn);

    const byId = await loadQuestions(admin, ordered);
    const orders = ordered.map((id) => optionOrder(byId.get(id)!.options.length));
    const { data: created, error: insertError } = await admin
      .from("topic_test_sessions")
      .insert({ user_id: userId, subject: pathId, topic_slug: spec.sessionTopic, question_ids: ordered, option_orders: orders })
      .select("*").single();
    if (insertError) {
      const { data: raced } = await openQuery();
      if (raced) return readyPayload(admin, raced as SessionRow);
      throw new Error(insertError.message);
    }
    return readyPayload(admin, created as SessionRow, byId);
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Could not start the master test" };
  }
}

export async function submitMasterTest(sessionId: string, answers: Record<number, number>): Promise<MasterSubmitResult> {
  try {
    const userId = await requireUserId();
    const admin = createAdminClient();
    const { data: sessionData, error } = await admin.from("topic_test_sessions").select("*").eq("id", sessionId).eq("user_id", userId).maybeSingle();
    if (error) throw new Error(error.message);
    const session = sessionData as SessionRow | null;
    if (!session || !session.topic_slug.startsWith("master:")) throw new Error("Master test not found");
    if (session.submitted_at) throw new Error("This test has already been submitted");
    // The path (or custom master path) may have been hidden since the test started.
    if (!(await canAccessMasterTest(userId, session.subject, session.topic_slug.slice("master:".length)))) {
      throw new Error("This master test is no longer available to you");
    }
    const total = session.question_ids.length;
    for (let i = 0; i < total; i++) if (typeof answers[i] !== "number") throw new Error("Answer every question before submitting");

    // Questions and the previous-attempt count load together.
    const testKey = `${session.subject}:${session.topic_slug.slice("master:".length)}`;
    const [byId, { count: previous }] = await Promise.all([
      loadQuestions(admin, session.question_ids),
      admin.from("master_test_results").select("id", { count: "exact", head: true }).eq("user_id", userId).eq("test_key", testKey),
    ]);
    const graded = session.question_ids.map((id, i) => {
      const q = byId.get(id)!;
      const g = gradeQuestion(q, session.option_orders[i], answers[i]);
      g.topic = topicInfo(q.subject, q.topic_slug);
      return g;
    });
    const score = graded.filter((g) => g.chosen === g.correct).length;
    const submittedAt = new Date().toISOString();

    const { data: closed, error: closeError } = await admin.from("topic_test_sessions")
      .update({ submitted_at: submittedAt, score, total, answers })
      .eq("id", sessionId).is("submitted_at", null).select("id");
    if (closeError) throw new Error(closeError.message);
    if (!closed || closed.length === 0) throw new Error("This test has already been submitted");

    const historyWrite = admin.from("user_question_history").upsert(
      graded.map((g) => ({
        user_id: userId, question_id: g.id, subject: session.subject, topic_slug: session.topic_slug,
        session_id: sessionId, correct: g.chosen === g.correct, submitted_at: submittedAt,
      })),
      { onConflict: "user_id,question_id" }
    );

    // Per-topic breakdown and missed topics.
    const byTopic = new Map<string, { subject: string; slug: string; title: string; correct: number; total: number }>();
    for (const g of graded) {
      const t = g.topic!;
      const key = `${t.subject}/${t.slug}`;
      const row = byTopic.get(key) ?? { ...t, correct: 0, total: 0 };
      row.total++;
      if (g.chosen === g.correct) row.correct++;
      byTopic.set(key, row);
    }
    const topicScores = [...byTopic.values()];

    // Blocking the questions and saving the result don't depend on each other — do both at once.
    const resultWrite = admin.from("master_test_results").insert({
      user_id: userId,
      subject: session.subject,
      test_key: testKey,
      session_id: sessionId,
      variant_index: (previous ?? 0) % 3,
      score,
      total,
      missed_topics: topicScores.filter((t) => t.correct < t.total).map((t) => t.slug),
      topic_scores: Object.fromEntries(topicScores.map((t) => [t.slug, { correct: t.correct, total: t.total }])),
      question_responses: graded.map((g) => ({
        question_id: g.id, question: g.question, options: g.options, chosen: g.chosen, correct: g.correct,
        chosen_text: g.options[g.chosen], correct_text: g.options[g.correct], explanation: g.explanation, reviewSlug: g.topic!.slug,
      })),
    });
    const [{ error: historyError }, { error: resultError }] = await Promise.all([historyWrite, resultWrite]);
    if (historyError) throw new Error(historyError.message);
    if (resultError) throw new Error(resultError.message);

    return { status: "submitted", score, total, questions: graded, topicScores };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Could not submit the master test" };
  }
}
