// Tests remaining for a student, worked out from pool usage with the same rules the test engine
// uses to draw questions: (active pool ∪ extras) − already taken − blocked.
//   topic test:  10 questions per test, so left = unseen questions ÷ 10 (normally 5 per topic)
//   master test: each topic gives its share per test, so left = the fewest full shares any topic
//                can still supply (normally 3 per area)
// Server-only: reads pool_questions with the admin client.

import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { availableQuestionIds, QUESTIONS_PER_TEST } from "@/lib/pools/engine";
import type { MasterSpec } from "@/lib/pools/master";
import { getPoolCounts } from "@/lib/pools/counts";

export interface Attempts {
  left: number;
  total: number;
}

type QRow = { id: string; subject: string; topic_slug: string };

async function overridesFor(userId: string) {
  const { data } = await createAdminClient().from("user_question_overrides").select("question_id, mode").eq("user_id", userId);
  const rows = (data ?? []) as { question_id: string; mode: "block" | "extra" }[];
  return {
    blocked: rows.filter((o) => o.mode === "block").map((o) => o.question_id),
    extraIds: rows.filter((o) => o.mode === "extra").map((o) => o.question_id),
  };
}

/** Topic tests left per "subject/slug" (topics without a pool are left out). */
export async function topicAttempts(userId: string, topics: { subject: string; slug: string }[]): Promise<Map<string, Attempts>> {
  const out = new Map<string, Attempts>();
  if (topics.length === 0) return out;
  const admin = createAdminClient();
  const slugs = [...new Set(topics.map((t) => t.slug))];

  const [active, history, { blocked, extraIds }] = await Promise.all([
    fetchAll<QRow>((from, to) =>
      admin.from("pool_questions").select("id, subject, topic_slug").eq("kind", "topic").eq("status", "active").in("topic_slug", slugs).order("id").range(from, to)
    ),
    fetchAll<{ question_id: string }>((from, to) =>
      admin.from("user_question_history").select("question_id").eq("user_id", userId).in("topic_slug", slugs).order("question_id").range(from, to)
    ),
    overridesFor(userId),
  ]);
  let extras: QRow[] = [];
  if (extraIds.length > 0) {
    const { data } = await admin.from("pool_questions").select("id, subject, topic_slug").eq("kind", "topic").in("id", extraIds).neq("status", "retired");
    extras = (data ?? []) as QRow[];
  }
  const taken = history.data.map((h) => h.question_id);

  for (const t of topics) {
    const match = (r: QRow) => r.subject === t.subject && r.topic_slug === t.slug;
    const pool = active.data.filter(match).map((r) => r.id);
    if (pool.length === 0) continue;
    const ex = extras.filter(match).map((r) => r.id);
    const left = availableQuestionIds({ pool, extras: ex, taken, blocked }).length;
    const total = availableQuestionIds({ pool, extras: ex, taken: [], blocked }).length;
    out.set(`${t.subject}/${t.slug}`, {
      left: Math.floor(left / QUESTIONS_PER_TEST),
      total: Math.floor(total / QUESTIONS_PER_TEST),
    });
  }
  return out;
}

/** Master tests left per spec key ("path:domain"); specs whose pool isn't stocked are left out. */
export async function masterAttempts(userId: string, specs: MasterSpec[]): Promise<Map<string, Attempts>> {
  const out = new Map<string, Attempts>();
  if (specs.length === 0) return out;
  const admin = createAdminClient();
  const pathIds = [...new Set(specs.map((s) => s.path.id))];

  const [active, history, { blocked }] = await Promise.all([
    fetchAll<QRow & { path_id: string }>((from, to) =>
      admin
        .from("pool_questions")
        .select("id, subject, topic_slug, path_id")
        .eq("kind", "master")
        .eq("status", "active")
        .in("path_id", pathIds)
        .order("id")
        .range(from, to)
    ),
    fetchAll<{ question_id: string }>((from, to) =>
      admin
        .from("user_question_history")
        .select("question_id")
        .eq("user_id", userId)
        .in("subject", pathIds)
        .like("topic_slug", "master:%")
        .order("question_id")
        .range(from, to)
    ),
    overridesFor(userId),
  ]);
  const taken = new Set(history.data.map((h) => h.question_id));
  const blockedSet = new Set(blocked);

  for (const spec of specs) {
    let left = Infinity;
    let total = Infinity;
    for (const t of spec.topics) {
      const ids = active.data
        .filter((r) => r.path_id === spec.path.id && r.subject === t.subject && r.topic_slug === t.slug && !blockedSet.has(r.id))
        .map((r) => r.id);
      total = Math.min(total, Math.floor(ids.length / t.quota));
      left = Math.min(left, Math.floor(ids.filter((id) => !taken.has(id)).length / t.quota));
    }
    if (Number.isFinite(total) && total > 0) out.set(spec.key, { left, total });
  }
  return out;
}

/**
 * Topic tests left for every topic pool, for one student — used by the admin student page, which
 * lists every path's topics. Uses the pool counts view plus a lookup of only the questions this
 * student has history or overrides for, instead of loading every pool question.
 */
export async function allTopicAttempts(userId: string): Promise<Map<string, Attempts>> {
  const admin = createAdminClient();
  const [counts, history, { blocked, extraIds }] = await Promise.all([
    getPoolCounts(admin),
    fetchAll<{ question_id: string }>((from, to) =>
      admin.from("user_question_history").select("question_id").eq("user_id", userId).order("question_id").range(from, to)
    ),
    overridesFor(userId),
  ]);

  // Status and topic of every question this student has touched (history, blocks, extras).
  const ids = [...new Set([...history.data.map((h) => h.question_id), ...blocked, ...extraIds])];
  const info = new Map<string, { key: string; status: string; kind: string }>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data } = await admin.from("pool_questions").select("id, kind, subject, topic_slug, status").in("id", ids.slice(i, i + 200));
    for (const r of (data ?? []) as { id: string; kind: string; subject: string; topic_slug: string; status: string }[]) {
      info.set(r.id, { key: `${r.subject}/${r.topic_slug}`, status: r.status, kind: r.kind });
    }
  }
  const takenSet = new Set(history.data.map((h) => h.question_id));
  const blockedSet = new Set(blocked);

  const pool = new Map<string, { size: number; taken: number; blocked: number; extras: number; extrasLeft: number }>();
  const entry = (key: string) => pool.get(key) ?? pool.set(key, { size: 0, taken: 0, blocked: 0, extras: 0, extrasLeft: 0 }).get(key)!;
  for (const r of counts.data) if (r.kind === "topic" && r.status === "active") entry(`${r.subject}/${r.topic_slug}`).size += r.n;

  for (const [id, q] of info) {
    if (q.kind !== "topic" || !pool.has(q.key)) continue;
    const e = entry(q.key);
    const isExtra = extraIds.includes(id) && q.status !== "retired" && q.status !== "active";
    if (blockedSet.has(id) && q.status === "active") e.blocked++;
    else if (q.status === "active" && takenSet.has(id)) e.taken++;
    if (isExtra && !blockedSet.has(id)) {
      e.extras++;
      if (!takenSet.has(id)) e.extrasLeft++;
    }
  }

  const out = new Map<string, Attempts>();
  for (const [key, e] of pool) {
    if (e.size === 0) continue;
    const total = e.size - e.blocked + e.extras;
    const left = e.size - e.blocked - e.taken + e.extrasLeft;
    out.set(key, { left: Math.floor(left / QUESTIONS_PER_TEST), total: Math.floor(total / QUESTIONS_PER_TEST) });
  }
  return out;
}
