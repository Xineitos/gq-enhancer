"use server";

// Admin server actions for editing pools. Every action checks the caller is an admin (role 1)
// on the server before touching anything.

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  duplicateProblems,
  poolSizeProblem,
  questionProblems,
  studentAvailableProblem,
  type QuestionFields,
} from "./validation";

export type ActionResult = { ok: true } | { ok: false; problems: string[] };

async function requireAdmin(): Promise<string> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  const { data } = await createAdminClient().from("profiles").select("role").eq("id", user.id).single();
  if (data?.role !== 1) throw new Error("Admins only");
  return user.id;
}

const fail = (e: unknown): ActionResult => ({ ok: false, problems: [e instanceof Error ? e.message : "Something went wrong"] });

interface Row extends Omit<QuestionFields, "code" | "section"> {
  id: string;
  status: "draft" | "active" | "retired";
  code: string | null;
  section: string | null;
}

export interface PoolChanges {
  /** Final list of existing question ids that should be in the pool (active). */
  pool: string[];
  /** Edited fields for existing questions. */
  edits: Record<string, QuestionFields>;
  /** New questions; inPool decides whether they go straight into the pool. */
  creates: { tempId: string; fields: QuestionFields; inPool: boolean }[];
}

const toDb = (f: QuestionFields) => ({
  question: f.question.trim(),
  code: f.code.trim() || null,
  options: f.options.map((o) => o.trim()),
  correct: f.correct,
  explanation: f.explanation.trim(),
  section: f.section.trim() || null,
});

/** Apply staged pool edits for one topic after validating the final state. */
export async function savePoolChanges(subject: string, topic: string, changes: PoolChanges): Promise<ActionResult> {
  try {
    const adminId = await requireAdmin();
    const db = createAdminClient();
    const { data, error } = await db
      .from("pool_questions")
      .select("id, status, question, code, options, correct, explanation, section")
      .eq("kind", "topic").eq("subject", subject).eq("topic_slug", topic).neq("status", "retired");
    if (error) throw new Error(error.message);
    const rows = new Map((data as Row[]).map((r) => [r.id, r]));

    // ── Validate the final state ──
    const problems: string[] = [];
    const finalPool = new Set(changes.pool.filter((id) => rows.has(id)));
    const fieldsOf = (id: string): QuestionFields => {
      const r = rows.get(id)!;
      return changes.edits[id] ?? { question: r.question, code: r.code ?? "", options: r.options as QuestionFields["options"], correct: r.correct, explanation: r.explanation, section: r.section ?? "" };
    };
    for (const id of Object.keys(changes.edits)) if (rows.has(id)) problems.push(...questionProblems(changes.edits[id], id));
    changes.creates.forEach((c, i) => problems.push(...questionProblems(c.fields, `New question ${i + 1}`)));
    const poolItems = [
      ...[...finalPool].map((id) => ({ label: id, ...fieldsOf(id) })),
      ...changes.creates.filter((c) => c.inPool).map((c, i) => ({ label: `New question ${i + 1}`, ...c.fields })),
    ];
    const sizeProblem = poolSizeProblem(poolItems.length);
    if (sizeProblem) problems.push(sizeProblem);
    problems.push(...duplicateProblems(poolItems));
    if (problems.length) return { ok: false, problems };

    // ── Apply ──
    const log: { question_id: string; action: string; before: unknown; after: unknown; edited_by: string }[] = [];
    const now = new Date().toISOString();

    for (const [id, f] of Object.entries(changes.edits)) {
      const before = rows.get(id);
      if (!before) continue;
      const after = toDb(f);
      const { error: e } = await db.from("pool_questions").update({ ...after, updated_at: now, updated_by: adminId }).eq("id", id);
      if (e) throw new Error(e.message);
      log.push({ question_id: id, action: "update", before, after, edited_by: adminId });
    }

    // New ids continue the topic's existing numbering (e.g. je.syntax.051).
    const prefix = (() => {
      const any = [...rows.keys()][0];
      return any ? any.replace(/\.\d+$/, "") : `${subject}.${topic}`;
    })();
    let next = Math.max(0, ...[...rows.keys()].map((id) => Number(id.match(/\.(\d+)$/)?.[1] ?? 0))) + 1;
    const createdInPool: string[] = [];
    for (const c of changes.creates) {
      const id = `${prefix}.${String(next++).padStart(3, "0")}`;
      const row = { id, kind: "topic", subject, topic_slug: topic, status: c.inPool ? "active" : "draft", ...toDb(c.fields), updated_by: adminId };
      const { error: e } = await db.from("pool_questions").insert(row);
      if (e) throw new Error(e.message);
      log.push({ question_id: id, action: "create", before: null, after: row, edited_by: adminId });
      if (c.inPool) createdInPool.push(id);
    }

    const removed = [...rows.values()].filter((r) => r.status === "active" && !finalPool.has(r.id)).map((r) => r.id);
    const added = [...rows.values()].filter((r) => r.status === "draft" && finalPool.has(r.id)).map((r) => r.id);
    if (removed.length) {
      const { error: e } = await db.from("pool_questions").update({ status: "draft", updated_at: now, updated_by: adminId }).in("id", removed);
      if (e) throw new Error(e.message);
      removed.forEach((id) => log.push({ question_id: id, action: "retire", before: { status: "active" }, after: { status: "draft" }, edited_by: adminId }));
    }
    if (added.length) {
      const { error: e } = await db.from("pool_questions").update({ status: "active", updated_at: now, updated_by: adminId }).in("id", added);
      if (e) throw new Error(e.message);
      added.forEach((id) => log.push({ question_id: id, action: "activate", before: { status: "draft" }, after: { status: "active" }, edited_by: adminId }));
    }

    // Swap rule: each incoming question inherits the per-student "taken" status of an outgoing one,
    // so every student's remaining questions stay in full sets of 10.
    const incoming = [...added, ...createdInPool];
    for (let k = 0; k < Math.min(removed.length, incoming.length); k++) {
      const { data: takers } = await db.from("user_question_history").select("user_id").eq("question_id", removed[k]);
      const rowsToAdd = (takers ?? []).map((t) => ({
        user_id: t.user_id, question_id: incoming[k], subject, topic_slug: topic, correct: null, inherited_from: removed[k], submitted_at: now,
      }));
      if (rowsToAdd.length) {
        const { error: e } = await db.from("user_question_history").upsert(rowsToAdd, { onConflict: "user_id,question_id", ignoreDuplicates: true });
        if (e) throw new Error(e.message);
      }
      log.push({ question_id: incoming[k], action: "replace", before: { replaces: removed[k] }, after: { inheritedBy: rowsToAdd.length }, edited_by: adminId });
    }

    if (log.length) await db.from("pool_question_edits").insert(log);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export interface StudentChanges {
  /** Taken questions to make available again (history rows deleted). */
  unblockTaken: string[];
  /** Questions to block for this student. */
  block: string[];
  /** Blocked questions to unblock (block override removed). */
  unblock: string[];
  /** Bank questions to give this student. */
  addExtra: string[];
  /** Extra questions to take away again. */
  removeExtra: string[];
}

/** Apply staged per-student changes for one topic after checking available questions stay in sets of 10. */
export async function saveStudentPoolChanges(userId: string, subject: string, topic: string, c: StudentChanges): Promise<ActionResult> {
  try {
    const adminId = await requireAdmin();
    const db = createAdminClient();
    const [qRes, hRes, oRes] = await Promise.all([
      db.from("pool_questions").select("id, status").eq("kind", "topic").eq("subject", subject).eq("topic_slug", topic).neq("status", "retired"),
      db.from("user_question_history").select("question_id").eq("user_id", userId).eq("subject", subject).eq("topic_slug", topic),
      db.from("user_question_overrides").select("question_id, mode").eq("user_id", userId),
    ]);
    if (qRes.error || hRes.error || oRes.error) throw new Error((qRes.error ?? hRes.error ?? oRes.error)!.message);

    const topicIds = new Set((qRes.data ?? []).map((q) => q.id as string));
    const active = new Set((qRes.data ?? []).filter((q) => q.status === "active").map((q) => q.id as string));
    const taken = new Set((hRes.data ?? []).map((h) => h.question_id as string));
    const overrides = (oRes.data ?? []).filter((o) => topicIds.has(o.question_id as string));
    const blocked = new Set(overrides.filter((o) => o.mode === "block").map((o) => o.question_id as string));
    const extras = new Set(overrides.filter((o) => o.mode === "extra").map((o) => o.question_id as string));

    c.unblockTaken.forEach((id) => taken.delete(id));
    c.unblock.forEach((id) => blocked.delete(id));
    c.block.forEach((id) => blocked.add(id));
    c.removeExtra.forEach((id) => extras.delete(id));
    c.addExtra.filter((id) => topicIds.has(id)).forEach((id) => extras.add(id));

    const available = [...new Set([...active, ...extras])].filter((id) => !taken.has(id) && !blocked.has(id)).length;
    const problem = studentAvailableProblem(available);
    if (problem) return { ok: false, problems: [problem] };

    if (c.unblockTaken.length) {
      await db.from("user_question_history").delete().eq("user_id", userId).in("question_id", c.unblockTaken);
      await db.from("pool_resets").insert({ user_id: userId, scope: "question", subject, topic_slug: topic, questions_freed: c.unblockTaken.length, reset_by: adminId });
    }
    const removeOverrides = [...c.unblock, ...c.removeExtra];
    if (removeOverrides.length) await db.from("user_question_overrides").delete().eq("user_id", userId).in("question_id", removeOverrides);
    const upserts = [
      ...c.block.map((id) => ({ user_id: userId, question_id: id, mode: "block", created_by: adminId })),
      ...c.addExtra.map((id) => ({ user_id: userId, question_id: id, mode: "extra", created_by: adminId })),
    ];
    if (upserts.length) {
      const { error: e } = await db.from("user_question_overrides").upsert(upserts, { onConflict: "user_id,question_id" });
      if (e) throw new Error(e.message);
    }
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Reset a student's used questions for one topic, or for every topic. */
export async function resetStudentPool(userId: string, scope: "topic" | "all", subject?: string, topic?: string): Promise<ActionResult> {
  try {
    const adminId = await requireAdmin();
    const db = createAdminClient();
    let q = db.from("user_question_history").delete().eq("user_id", userId);
    if (scope === "topic") {
      if (!subject || !topic) throw new Error("Pick a topic to reset");
      q = q.eq("subject", subject).eq("topic_slug", topic);
    }
    const { data, error } = await q.select("question_id");
    if (error) throw new Error(error.message);
    await db.from("pool_resets").insert({
      user_id: userId, scope, subject: scope === "topic" ? subject : null, topic_slug: scope === "topic" ? topic : null,
      questions_freed: data?.length ?? 0, reset_by: adminId,
    });
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
