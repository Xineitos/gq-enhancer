// One-off: carry students' progress from the original fixed JavaScript / React topic tests into
// the question pools. For every saved legacy result we know which of the 3 question sets the
// student took (variant_index), so the matching pool questions are marked as taken for them —
// their next pool tests only draw questions they haven't seen. Scores stay in topic_test_results.
//
// Run AFTER the converted pools are seeded (npm run pools:seed). Safe to re-run: existing history
// rows are never overwritten.
//
//   node --env-file=.env.local scripts/backfill-legacy-history.mjs            (dry run)
//   node --env-file=.env.local scripts/backfill-legacy-history.mjs --apply

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const apply = process.argv.includes("--apply");
const here = dirname(fileURLToPath(import.meta.url));
const map = JSON.parse(readFileSync(join(here, "legacy-variant-map.json"), "utf8"));

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY (use --env-file=.env.local).");
  process.exit(1);
}
const db = createClient(url, key, { auth: { persistSession: false } });

// Legacy results: no session_id (pool tests always set one).
const results = [];
for (let from = 0; ; from += 1000) {
  const { data, error } = await db
    .from("topic_test_results")
    .select("id, user_id, subject, topic_slug, variant_index, question_responses, created_at")
    .in("subject", ["javascript", "react"])
    .in("topic_slug", Object.keys(map))
    .is("session_id", null)
    .order("id")
    .range(from, from + 999);
  if (error) throw new Error(error.message);
  results.push(...data);
  if (data.length < 1000) break;
}

const rows = new Map(); // `${user}|${question}` → history row (earliest attempt wins)
let unmapped = 0;
for (const r of results) {
  const topic = map[r.topic_slug];
  if (!topic || topic.subject !== r.subject) continue;
  const ids = r.variant_index == null ? null : topic.variants[r.variant_index];
  if (!ids) {
    unmapped++;
    continue;
  }
  const responses = Array.isArray(r.question_responses) ? r.question_responses : [];
  ids.forEach((questionId, i) => {
    const resp = responses.length === ids.length ? responses[i] : null;
    const k = `${r.user_id}|${questionId}`;
    const existing = rows.get(k);
    if (existing && existing.submitted_at <= r.created_at) return;
    rows.set(k, {
      user_id: r.user_id,
      question_id: questionId,
      subject: r.subject,
      topic_slug: r.topic_slug,
      session_id: null,
      correct: resp && typeof resp.chosen === "number" ? resp.chosen === resp.correct : null,
      submitted_at: r.created_at,
    });
  });
}

const students = new Set([...rows.values()].map((r) => r.user_id));
console.log(`Legacy results found: ${results.length}`);
console.log(`Results without a recorded question set (can't be mapped, score kept): ${unmapped}`);
console.log(`Questions to mark as taken: ${rows.size} across ${students.size} student(s)`);

if (!apply) {
  console.log("\nDry run — nothing written. Re-run with --apply to write.");
  process.exit(0);
}

const all = [...rows.values()];
for (let i = 0; i < all.length; i += 500) {
  const { error } = await db
    .from("user_question_history")
    .upsert(all.slice(i, i + 500), { onConflict: "user_id,question_id", ignoreDuplicates: true });
  if (error) throw new Error(error.message);
}
console.log("Done — history written (existing rows left unchanged).");
