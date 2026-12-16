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
import { getMasterSpec, masterStocked, slugify } from "./master";
import { getTopicBySlug, type Subject } from "@/lib/topics/data";
import { reviewTarget } from "@/lib/lessons/review-target";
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

const QUESTION_COLUMNS = "id, question, code, options, correct, explanation, subject, topic_slug, section";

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

// ─────────────────────────────────────────────────────────────────────────────
// Orphaned attempts. A submit closes the session first and saves the result after it; if that save
// fails and the student reloads instead of pressing Submit again, the attempt is used but has no
// result. Before drawing a new test, startTopicTest / startMasterTest look for this student's recent
// closed sessions of the same test that have no result row and finish them through the normal retry
// path (submitTopicTest / submitMasterTest in "recovery" mode: re-grade from the stored answers,
// write any missing history and insert the result).
// The look-back is short on purpose: an admin "Clear test history" deletes result rows, and an old
// closed session without a result may be one of those, not a failed save. (clearTestHistory also
// deletes the closed sessions now, so this only matters for clears made before that change.)
// ─────────────────────────────────────────────────────────────────────────────

const ORPHAN_LOOKBACK_MS = 60 * 60 * 1000; // 1 hour
const ORPHAN_LIMIT = 3;

/** This student's recent closed sessions of one test. Run alongside the start queries. */
function recentClosedSessions(admin: ReturnType<typeof createAdminClient>, userId: string, subject: string, topicSlug: string) {
  return admin
    .from("topic_test_sessions")
    .select("id")
    .eq("user_id", userId)
    .eq("subject", subject)
    .eq("topic_slug", topicSlug)
    .not("submitted_at", "is", null)
    .gte("submitted_at", new Date(Date.now() - ORPHAN_LOOKBACK_MS).toISOString())
    .order("submitted_at", { ascending: false })
    .limit(ORPHAN_LIMIT);
}

/**
 * Finish any of these closed sessions that have no result row. Returns true when one was finished
 * (its history may have been written just now, so the caller re-reads history before drawing).
 * Best effort: a failure here never stops a new test from starting.
 */
async function finishOrphans(
  admin: ReturnType<typeof createAdminClient>,
  table: "topic_test_results" | "master_test_results",
  userId: string,
  sessionIds: string[],
  finish: (sessionId: string) => Promise<{ status: string }>
): Promise<boolean> {
  if (sessionIds.length === 0) return false;
  const { data, error } = await admin.from(table).select("session_id").eq("user_id", userId).in("session_id", sessionIds);
  if (error) return false;
  const saved = new Set((data ?? []).map((r) => r.session_id as string));
  let finished = false;
  for (const id of sessionIds) {
    if (saved.has(id)) continue;
    const res = await finish(id).catch(() => null);
    if (res?.status === "submitted") finished = true;
  }
  return finished;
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
    const historyQuery = () =>
      admin
        .from("user_question_history")
        .select("question_id")
        .eq("user_id", userId)
        .eq("subject", subject)
        .eq("topic_slug", topicSlug);
    const [openRes, poolRes, firstHistoryRes, overridesRes, closedRes] = await Promise.all([
      openQuery(),
      admin
        .from("pool_questions")
        .select("id")
        .eq("kind", "topic")
        .eq("subject", subject)
        .eq("topic_slug", topicSlug)
        .eq("status", "active"),
      historyQuery(),
      admin.from("user_question_overrides").select("question_id, mode").eq("user_id", userId),
      recentClosedSessions(admin, userId, subject, topicSlug),
    ]);
    // Finish a recent attempt whose result never saved (see "Orphaned attempts" above); if one was
    // finished its history may be new, so read history again before drawing.
    const recovered = await finishOrphans(
      admin, "topic_test_results", userId,
      (closedRes.data ?? []).map((r) => r.id as string),
      (id) => submitTopicTest(id, {})
    );
    const historyRes = recovered ? await historyQuery() : firstHistoryRes;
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

// ─────────────────────────────────────────────────────────────────────────────
// Submitting. Closing the session (setting submitted_at, with the answers, score and total) is
// the commit point: it uses up the attempt. The history rows and the result row are written
// after it, so if either write fails the student can press Submit again — the retry re-grades
// from the answers stored on the session and writes whatever is missing, instead of reporting
// "already submitted" with no result saved.
// ─────────────────────────────────────────────────────────────────────────────

type Admin = ReturnType<typeof createAdminClient>;

/** Postgres unique_violation — the result for this session is already saved (migration 020). */
const UNIQUE_VIOLATION = "23505";

/** Shown when the session is closed but saving its history/result failed — a retry finishes it. */
const RETRY_HINT = " Your answers are saved: press Submit again to finish.";

/** How a submit call relates to the session's state. */
type SubmitMode =
  | "first"     // this call closed the session — it owns the writes
  | "recovery"  // the session was already closed when this call began — redo any missing writes
  | "raced";    // another request closed the session while this one was grading — it owns the writes

async function loadOwnSession(admin: Admin, sessionId: string, userId: string): Promise<SessionRow | null> {
  const { data, error } = await admin
    .from("topic_test_sessions")
    .select("*")
    .eq("id", sessionId)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as SessionRow | null) ?? null;
}

function hasEveryAnswer(total: number, answers: Record<number, number>): boolean {
  for (let i = 0; i < total; i++) if (typeof answers[i] !== "number") return false;
  return true;
}

/** Grade the session's questions against `answers` (position → shown option index). */
async function gradeSession(
  admin: Admin,
  session: SessionRow,
  answers: Record<number, number>,
  withTopics: boolean
): Promise<GradedQuestion[]> {
  const byId = await loadQuestions(admin, session.question_ids);
  return session.question_ids.map((id, i) => {
    const q = byId.get(id);
    if (!q) throw new Error(`Question ${id} is missing from the pool`);
    const g = gradeQuestion(q, session.option_orders[i], answers[i]);
    if (withTopics) g.topic = topicInfo(q.subject, q.topic_slug);
    // Master tests keep the right answer hidden, so their term is chosen from the question alone.
    g.review = reviewTarget(q.subject, q.topic_slug, q.section, withTopics ? [q.question] : [q.question, q.options[q.correct], q.explanation]);
    return g;
  });
}

/**
 * Close an open session with its answers and score. Returns false when another request closed
 * it first — the submitted_at guard is what stops a double submit.
 */
async function closeSession(
  admin: Admin,
  sessionId: string,
  fields: { submitted_at: string; score: number; total: number; answers: Record<number, number> }
): Promise<boolean> {
  const { data, error } = await admin
    .from("topic_test_sessions")
    .update(fields)
    .eq("id", sessionId)
    .is("submitted_at", null)
    .select("id");
  if (error) throw new Error(error.message);
  return !!data && data.length > 0;
}

/** Block the test's questions for this student. Safe to repeat (keyed on user + question). */
async function writeHistory(
  admin: Admin,
  userId: string,
  session: SessionRow,
  graded: GradedQuestion[],
  submittedAt: string,
  mode: SubmitMode
): Promise<void> {
  const { error } = await admin.from("user_question_history").upsert(
    graded.map((g) => ({
      user_id: userId,
      question_id: g.id,
      subject: session.subject,
      topic_slug: session.topic_slug,
      session_id: session.id,
      correct: g.chosen === g.correct,
      submitted_at: submittedAt,
    })),
    // A retry only fills in missing rows, so it never overwrites a row written since
    // (e.g. after an admin reset freed the question and a later test used it).
    { onConflict: "user_id,question_id", ignoreDuplicates: mode === "recovery" }
  );
  if (error) throw new Error(error.message);
}

/** True when a result row for this session is already saved. */
async function resultExists(admin: Admin, table: "topic_test_results" | "master_test_results", userId: string, sessionId: string) {
  const { data, error } = await admin.from(table).select("id").eq("user_id", userId).eq("session_id", sessionId).limit(1);
  if (error) throw new Error(error.message);
  return (data ?? []).length > 0;
}

/**
 * Work out which answers grade this submit, and whether this call is a first submit or a retry
 * of one that was closed but not fully saved. Throws for anything the student must fix.
 */
function submitPlan(session: SessionRow, answers: Record<number, number>) {
  const total = session.question_ids.length;
  if (session.submitted_at) {
    // Already closed: the stored answers are what was submitted — ignore whatever the client sent.
    const stored = answersFromJson(session.answers);
    if (!hasEveryAnswer(total, stored)) throw new Error("This test has already been submitted");
    return { mode: "recovery" as SubmitMode, answers: stored, submittedAt: session.submitted_at, total };
  }
  if (!hasEveryAnswer(total, answers)) throw new Error("Answer every question before submitting");
  return { mode: "first" as SubmitMode, answers, submittedAt: new Date().toISOString(), total };
}

/**
 * Grade the test, block its questions for this student, and save the result.
 * `answers` are the student's picks (position → shown option index).
 * Calling it again for a test that was closed but whose result didn't save finishes the save
 * and returns the same score.
 */
export async function submitTopicTest(sessionId: string, answers: Record<number, number>): Promise<SubmitResult> {
  try {
    const userId = await requireUserId();
    const admin = createAdminClient();

    let session = await loadOwnSession(admin, sessionId, userId);
    if (!session || session.topic_slug.startsWith("master:")) throw new Error("Test not found");
    let plan = submitPlan(session, answers);
    let graded = await gradeSession(admin, session, plan.answers, false);
    let score = graded.filter((g) => g.chosen === g.correct).length;

    if (plan.mode === "first") {
      const won = await closeSession(admin, sessionId, { submitted_at: plan.submittedAt, score, total: plan.total, answers: plan.answers });
      if (!won) {
        // Another request (a second tab, a double click) closed it first and is saving the result.
        // Show the score from what it stored, but leave the writes to it so there is only one result.
        session = await loadOwnSession(admin, sessionId, userId);
        if (!session?.submitted_at) throw new Error("This test has already been submitted");
        plan = { ...submitPlan(session, answers), mode: "raced" };
        graded = await gradeSession(admin, session, plan.answers, false);
        score = graded.filter((g) => g.chosen === g.correct).length;
      }
    }

    if (plan.mode !== "raced") {
      const s = session;
      try {
        // Save the result where the profile, dashboard and admin pages already read it.
        // Each response is a snapshot, so later edits to a question never change history.
        const saveResult = async () => {
          if (plan.mode === "recovery" && (await resultExists(admin, "topic_test_results", userId, sessionId))) return;
          const result: Record<string, unknown> = {
            user_id: userId,
            subject: s.subject,
            topic_slug: s.topic_slug,
            score,
            total: plan.total,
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
              reviewSlug: s.topic_slug,
            })),
          };
          let { error } = await admin.from("topic_test_results").insert(s.path_id ? { ...result, path_id: s.path_id } : result);
          if (s.path_id && missingPathColumn(error)) ({ error } = await admin.from("topic_test_results").insert(result));
          if (error && error.code !== UNIQUE_VIOLATION) throw new Error(error.message);
        };
        // Blocking the questions and saving the result don't depend on each other — do both at once.
        await Promise.all([writeHistory(admin, userId, s, graded, plan.submittedAt, plan.mode), saveResult()]);
      } catch (e) {
        throw new Error((e instanceof Error ? e.message : "Could not save the result") + RETRY_HINT);
      }
    }

    return { status: "submitted", score, total: plan.total, questions: graded };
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


/** Ids of these questions this student already has a history row for (chunked to keep URLs short). */
async function takenQuestionIds(admin: ReturnType<typeof createAdminClient>, userId: string, ids: string[]): Promise<Set<string>> {
  const CHUNK = 150;
  const chunks: string[][] = [];
  for (let i = 0; i < ids.length; i += CHUNK) chunks.push(ids.slice(i, i + CHUNK));
  const pages = await Promise.all(
    chunks.map((c) => admin.from("user_question_history").select("question_id").eq("user_id", userId).in("question_id", c))
  );
  const taken = new Set<string>();
  for (const { data, error } of pages) {
    if (error) throw new Error(error.message);
    for (const r of data ?? []) taken.add(r.question_id as string);
  }
  return taken;
}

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
    const [openRes, poolRes, overridesRes, closedRes] = await Promise.all([
      openQuery(),
      admin.from("pool_questions").select("id, subject, topic_slug").eq("kind", "master").eq("path_id", pathId).eq("status", "active"),
      admin.from("user_question_overrides").select("question_id").eq("user_id", userId).eq("mode", "block"),
      recentClosedSessions(admin, userId, pathId, spec.sessionTopic),
    ]);
    // Finish a recent attempt whose result never saved (see "Orphaned attempts" above) before the
    // history below is read, so its questions count as taken.
    await finishOrphans(
      admin, "master_test_results", userId,
      (closedRes.data ?? []).map((r) => r.id as string),
      (id) => submitMasterTest(id, {})
    );
    if (openRes.error) throw new Error(openRes.error.message);
    if (openRes.data) {
      const open = openRes.data as SessionRow;
      // An unfinished test drawn before its pool was rewritten would show retired questions: drop it
      // and draw a fresh one (unsubmitted tests don't count as an attempt or block any questions).
      if (!(await hasRetired(admin, open.question_ids))) return readyPayload(admin, open);
      await admin.from("topic_test_sessions").delete().eq("id", open.id).is("submitted_at", null);
    }
    if (poolRes.error) throw new Error(poolRes.error.message);
    const blocked = new Set((overridesRes.data ?? []).map((r) => r.question_id as string));
    // Only this test's topics matter (the path's master pool also holds its other domains).
    const inSpec = new Set(spec.topics.map((t) => `${t.subject}/${t.slug}`));
    const pool = ((poolRes.data ?? []) as { id: string; subject: string; topic_slug: string }[]).filter((q) =>
      inSpec.has(`${q.subject}/${q.topic_slug}`)
    );
    if (pool.length === 0) return { status: "unavailable" };
    // "Taken" is any history row for one of these questions, matched by question id — the same rule
    // pool usage ("tests left") counts with. Matching on the history row's subject / topic_slug
    // ("master:<domain>") would miss questions answered before a domain was renamed or a topic moved.
    const taken = await takenQuestionIds(admin, userId, pool.map((q) => q.id));

    // A topic with fewer active questions than its quota (e.g. a lesson added before its master
    // questions) means the test isn't stocked yet — not that the student used everything.
    if (!masterStocked(spec, (subject, slug) => pool.filter((q) => q.subject === subject && q.topic_slug === slug).length)) {
      return { status: "unavailable" };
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
    let session = await loadOwnSession(admin, sessionId, userId);
    if (!session || !session.topic_slug.startsWith("master:")) throw new Error("Master test not found");
    let plan = submitPlan(session, answers);
    // The path (or custom master path) may have been hidden since the test started. A retry of an
    // already-closed test skips this: the attempt is used, so its result is still saved and shown.
    if (plan.mode === "first" && !(await canAccessMasterTest(userId, session.subject, session.topic_slug.slice("master:".length)))) {
      throw new Error("This master test is no longer available to you");
    }
    let graded = await gradeSession(admin, session, plan.answers, true);
    let score = graded.filter((g) => g.chosen === g.correct).length;

    if (plan.mode === "first") {
      const won = await closeSession(admin, sessionId, { submitted_at: plan.submittedAt, score, total: plan.total, answers: plan.answers });
      if (!won) {
        // Another request closed it first and is saving the result — show the score from what it
        // stored, but leave the writes to it so there is only one result.
        session = await loadOwnSession(admin, sessionId, userId);
        if (!session?.submitted_at) throw new Error("This test has already been submitted");
        plan = { ...submitPlan(session, answers), mode: "raced" };
        graded = await gradeSession(admin, session, plan.answers, true);
        score = graded.filter((g) => g.chosen === g.correct).length;
      }
    }
    const total = plan.total;
    const s = session;
    const testKey = `${s.subject}:${s.topic_slug.slice("master:".length)}`;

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

    if (plan.mode !== "raced") {
      try {
        const saveResult = async () => {
          if (plan.mode === "recovery" && (await resultExists(admin, "master_test_results", userId, sessionId))) return;
          // Earlier attempts at this master test (this session's result isn't saved yet).
          const { count: previous, error: countError } = await admin
            .from("master_test_results")
            .select("id", { count: "exact", head: true })
            .eq("user_id", userId)
            .eq("test_key", testKey);
          if (countError) throw new Error(countError.message);
          const { error } = await admin.from("master_test_results").insert({
            user_id: userId,
            subject: s.subject,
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
          if (error && error.code !== UNIQUE_VIOLATION) throw new Error(error.message);
        };
        // Blocking the questions and saving the result don't depend on each other — do both at once.
        await Promise.all([writeHistory(admin, userId, s, graded, plan.submittedAt, plan.mode), saveResult()]);
      } catch (e) {
        throw new Error((e instanceof Error ? e.message : "Could not save the result") + RETRY_HINT);
      }
    }

    return { status: "submitted", score, total, questions: graded, topicScores };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Could not submit the master test" };
  }
}
