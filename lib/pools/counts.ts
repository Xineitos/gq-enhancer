// Pool sizes for the admin pages. Reads the pool_question_counts view (migration 013) — one small
// request. Until that migration has run, falls back to paging through pool_questions.
import type { SupabaseClient } from "@supabase/supabase-js";
import { fetchAll } from "@/lib/supabase/fetch-all";

export interface PoolCountRow {
  kind: "topic" | "master";
  subject: string;
  topic_slug: string;
  path_id: string | null;
  status: "draft" | "active" | "retired";
  n: number;
}

export async function getPoolCounts(db: SupabaseClient): Promise<{ data: PoolCountRow[]; error: { message: string } | null }> {
  const view = await db.from("pool_question_counts").select("kind, subject, topic_slug, path_id, status, n");
  if (!view.error) return { data: (view.data ?? []) as PoolCountRow[], error: null };

  // Fallback: aggregate here. This pages through every question (~34k rows, seconds), so say so —
  // it usually means the view is missing or not granted to service_role (see migration 021).
  console.warn("[pool counts] pool_question_counts unavailable, counting every row instead:", view.error.message);
  const { data, error } = await fetchAll<Omit<PoolCountRow, "n">>((from, to) =>
    db.from("pool_questions").select("kind, subject, topic_slug, path_id, status").order("id").range(from, to)
  );
  if (error) return { data: [], error };
  const map = new Map<string, PoolCountRow>();
  for (const r of data) {
    const key = `${r.kind}|${r.subject}|${r.topic_slug}|${r.path_id}|${r.status}`;
    const row = map.get(key);
    if (row) row.n++;
    else map.set(key, { ...r, n: 1 });
  }
  return { data: [...map.values()], error: null };
}
