// Tests remaining for a student, worked out from pool usage with the same rules the test engine
// uses to draw questions: (active pool ∪ extras) − already taken − blocked.
//   topic test:  10 questions per test (15 for 75-question pools), so left = unseen ÷ test size (normally 5 per topic)
//   master test: each topic gives its share per test, so left = the fewest full shares any topic
//                can still supply (normally 3 per area)
//
// Everything comes from one per-student summary (`poolUsage`): the pool_usage database function
// returns one row per pool, so pages never download question rows just to count them. It is
// cached per request, so every component on a page shares one call.
// Server-only: uses the admin client.

import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { testSizeFor } from "@/lib/pools/engine";
import { masterStocked, type MasterSpec } from "@/lib/pools/master";

export interface Attempts {
  left: number;
  total: number;
  /** Topic tests: questions per test (10, or 15 for 75-question pools) */
  size?: number;
}

export interface PoolUsageRow {
  kind: "topic" | "master";
  subject: string;
  topic_slug: string;
  path_id: string | null;
  /** Active questions in the pool (pool size, same for every student) */
  active: number;
  /** Questions this student can ever be drawn: active + their extras − their blocks */
  total: number;
  /** total − questions they've already taken */
  available: number;
}

/** One row per pool for this student. Falls back to counting in the app if migration 016 isn't run. */
export const poolUsage = cache(async (userId: string): Promise<PoolUsageRow[]> => {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("pool_usage", { p_user: userId });
  if (!error) return (data ?? []) as PoolUsageRow[];
  return poolUsageFallback(userId);
});

async function poolUsageFallback(userId: string): Promise<PoolUsageRow[]> {
  const admin = createAdminClient();
  type Q = { id: string; kind: "topic" | "master"; subject: string; topic_slug: string; path_id: string | null; status: string };
  const [active, history, overrides] = await Promise.all([
    fetchAll<Q>((from, to) =>
      admin.from("pool_questions").select("id, kind, subject, topic_slug, path_id, status").eq("status", "active").order("id").range(from, to)
    ),
    fetchAll<{ question_id: string }>((from, to) =>
      admin.from("user_question_history").select("question_id").eq("user_id", userId).order("question_id").range(from, to)
    ),
    admin.from("user_question_overrides").select("question_id, mode").eq("user_id", userId),
  ]);
  const ov = (overrides.data ?? []) as { question_id: string; mode: "block" | "extra" }[];
  const blocked = new Set(ov.filter((o) => o.mode === "block").map((o) => o.question_id));
  const extraIds = ov.filter((o) => o.mode === "extra").map((o) => o.question_id);
  let extras: Q[] = [];
  if (extraIds.length > 0) {
    const { data } = await admin.from("pool_questions").select("id, kind, subject, topic_slug, path_id, status").eq("kind", "topic").in("id", extraIds).neq("status", "retired");
    extras = (data ?? []) as Q[];
  }
  const taken = new Set(history.data.map((h) => h.question_id));

  const rows = new Map<string, PoolUsageRow>();
  const seen = new Set<string>();
  for (const q of [...active.data, ...extras]) {
    if (seen.has(q.id)) continue;
    seen.add(q.id);
    const key = `${q.kind}|${q.subject}|${q.topic_slug}|${q.path_id}`;
    const r = rows.get(key) ?? { kind: q.kind, subject: q.subject, topic_slug: q.topic_slug, path_id: q.path_id, active: 0, total: 0, available: 0 };
    if (q.status === "active") r.active++;
    if (!blocked.has(q.id)) {
      r.total++;
      if (!taken.has(q.id)) r.available++;
    }
    rows.set(key, r);
  }
  return [...rows.values()];
}

const topicKey = (subject: string, slug: string) => `${subject}/${slug}`;

/** Topic pools keyed "subject/slug" for this student. */
async function topicRows(userId: string) {
  const out = new Map<string, PoolUsageRow>();
  for (const r of await poolUsage(userId)) if (r.kind === "topic") out.set(topicKey(r.subject, r.topic_slug), r);
  return out;
}

/** Topic tests left per "subject/slug" (topics without a pool are left out). */
export async function topicAttempts(userId: string, topics: { subject: string; slug: string }[]): Promise<Map<string, Attempts>> {
  const rows = await topicRows(userId);
  const out = new Map<string, Attempts>();
  for (const t of topics) {
    const r = rows.get(topicKey(t.subject, t.slug));
    if (!r || r.active === 0) continue;
    out.set(topicKey(t.subject, t.slug), {
      left: Math.floor(r.available / testSizeFor(r.active)),
      total: Math.floor(r.total / testSizeFor(r.active)),
      size: testSizeFor(r.active),
    });
  }
  return out;
}

/** Topic tests left for every topic pool — used by the admin student page, which lists every path. */
export async function allTopicAttempts(userId: string): Promise<Map<string, Attempts>> {
  const out = new Map<string, Attempts>();
  for (const [key, r] of await topicRows(userId)) {
    if (r.active === 0) continue;
    const size = testSizeFor(r.active);
    out.set(key, { left: Math.floor(r.available / size), total: Math.floor(r.total / size), size });
  }
  return out;
}

/** Master pool rows keyed "path|subject/slug" for this student. */
async function masterRows(userId: string) {
  const out = new Map<string, PoolUsageRow>();
  for (const r of await poolUsage(userId)) if (r.kind === "master") out.set(`${r.path_id}|${topicKey(r.subject, r.topic_slug)}`, r);
  return out;
}

/**
 * Master tests left per spec key ("path:domain"). Specs that can't be started yet (masterStocked:
 * some topic has fewer active questions than its quota) are left out, so "has an entry" means
 * "the test can be started" everywhere — the same rule startMasterTest uses.
 */
export async function masterAttempts(userId: string, specs: MasterSpec[]): Promise<Map<string, Attempts>> {
  const out = new Map<string, Attempts>();
  if (specs.length === 0) return out;
  const rows = await masterRows(userId);
  for (const spec of specs) {
    if (!masterStocked(spec, (subject, slug) => rows.get(`${spec.path.id}|${topicKey(subject, slug)}`)?.active ?? 0)) continue;
    let left = Infinity;
    let total = Infinity;
    for (const t of spec.topics) {
      const r = rows.get(`${spec.path.id}|${topicKey(t.subject, t.slug)}`);
      total = Math.min(total, Math.floor((r?.total ?? 0) / t.quota));
      left = Math.min(left, Math.floor((r?.available ?? 0) / t.quota));
    }
    // total can be 0 when the student's blocked questions leave too few: the test starts but reports
    // "exhausted", so it still gets an entry (0 of 0 left) rather than showing as "soon".
    if (Number.isFinite(total)) out.set(spec.key, { left, total });
  }
  return out;
}

/** Active master questions per "subject/slug" for one path (pool size, not student-specific). */
export async function masterPoolSizes(userId: string, pathId: string): Promise<Record<string, number>> {
  const out: Record<string, number> = {};
  for (const r of await poolUsage(userId)) {
    if (r.kind === "master" && r.path_id === pathId) out[topicKey(r.subject, r.topic_slug)] = (out[topicKey(r.subject, r.topic_slug)] ?? 0) + r.active;
  }
  return out;
}

/** True when the topic has an active question pool. */
export async function hasTopicPool(userId: string, subject: string, slug: string): Promise<boolean> {
  // Pool mode only once a full test can be drawn (same size rule as the draw itself).
  const active = (await topicRows(userId)).get(topicKey(subject, slug))?.active ?? 0;
  return active > 0 && active >= testSizeFor(active);
}
