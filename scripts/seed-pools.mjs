#!/usr/bin/env node
// Validate question pool files in pools/ and load them into Supabase.
//
//   npm run pools:check   → validate only (no database access)
//   npm run pools:seed    → validate, then insert questions that don't exist yet
//
// Inserting never overwrites existing rows: once seeded, the database is the source of
// truth and questions are edited in admin. Requires NEXT_PUBLIC_SUPABASE_URL and
// SUPABASE_SERVICE_ROLE_KEY (read from .env.local by the npm script).

import { readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const POOLS_DIR = join(ROOT, "pools");
const TOPIC_POOL_SIZE = 50;
const LARGE_TOPIC_POOL_SIZE = 75; // upgraded pools: 15-question tests, still 5 per student
const MASTER_POOL_SIZE = 120; // 40 questions × 3 tests

const checkOnly = process.argv.includes("--check");

async function loadPools() {
  const pools = [];
  for (const entry of await readdir(POOLS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    for (const file of await readdir(join(POOLS_DIR, entry.name))) {
      if (!file.endsWith(".ts")) continue;
      const mod = await import(pathToFileURL(join(POOLS_DIR, entry.name, file)).href);
      if (!mod.pool) throw new Error(`${entry.name}/${file} has no "pool" export`);
      pools.push({ file: `${entry.name}/${file}`, pool: mod.pool });
    }
  }
  return pools;
}

function validate(file, pool) {
  const problems = [];
  if (pool.kind === "topic") {
    // Retired questions stay in the file (so ids keep their positions) but aren't part of the pool.
    const active = pool.questions.filter((q) => q.status !== "retired").length;
    if (active !== TOPIC_POOL_SIZE && active !== LARGE_TOPIC_POOL_SIZE) problems.push(`has ${active} active questions — topic pools need exactly ${TOPIC_POOL_SIZE} (10-question tests) or ${LARGE_TOPIC_POOL_SIZE} (15-question tests)`);
  } else if (pool.kind === "master") {
    const activeQs = pool.questions.filter((q) => q.status !== "retired");
    if (activeQs.length !== MASTER_POOL_SIZE) problems.push(`has ${activeQs.length} active questions — master pools need exactly ${MASTER_POOL_SIZE}`);
    const perTopic = {};
    activeQs.forEach((q) => { perTopic[q.topic] = (perTopic[q.topic] ?? 0) + 1; });
    for (const [t, n] of Object.entries(perTopic)) if (n % 3 !== 0) problems.push(`topic ${t} has ${n} master questions — must be a multiple of 3 (3 tests)`);
  } else problems.push(`unknown kind "${pool.kind}"`);
  const seenText = new Map();
  pool.questions.forEach((q, i) => {
    const n = i + 1;
    if (!q.question?.trim()) problems.push(`#${n}: empty question`);
    if (!Array.isArray(q.options) || q.options.length !== 4) problems.push(`#${n}: needs exactly 4 options`);
    else if (new Set(q.options.map((o) => o.trim())).size !== 4) problems.push(`#${n}: duplicate options`);
    if (![0, 1, 2, 3].includes(q.correct)) problems.push(`#${n}: correct must be 0–3`);
    if (!q.explanation?.trim()) problems.push(`#${n}: missing explanation`);
    const key = (q.question + "|" + (q.code ?? "")).trim().toLowerCase();
    if (q.status === "retired") return;
    if (seenText.has(key)) problems.push(`#${n}: duplicate of #${seenText.get(key)}`);
    seenText.set(key, n);
  });
  return problems.map((p) => `${file}: ${p}`);
}

function toRows(pool) {
  return pool.questions.map((q, i) => ({
    id: `${pool.idPrefix}.${String(i + 1).padStart(3, "0")}`,
    kind: pool.kind,
    subject: pool.kind === "master" ? (q.subject ?? pool.pathId) : pool.subject,
    topic_slug: pool.kind === "master" ? q.topic : pool.topicSlug,
    path_id: pool.kind === "master" ? pool.pathId : null,
    status: q.status === "retired" ? "retired" : "active",
    question: q.question,
    code: q.code ?? null,
    options: q.options,
    correct: q.correct,
    explanation: q.explanation,
    section: q.section,
  }));
}

const pools = await loadPools();
const problems = pools.flatMap(({ file, pool }) => validate(file, pool));
const prefixes = pools.map(({ pool }) => pool.idPrefix);
const dupPrefix = prefixes.filter((p, i) => prefixes.indexOf(p) !== i);
if (dupPrefix.length) problems.push(`duplicate idPrefix: ${[...new Set(dupPrefix)].join(", ")}`);

for (const { file, pool } of pools) {
  const answerSpread = [0, 0, 0, 0];
  pool.questions.forEach((q) => answerSpread[q.correct]++);
  console.log(`${file.padEnd(55)} ${String(pool.questions.length).padStart(3)} questions  answers A-D: ${answerSpread.join("/")}`);
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n  ` + problems.join("\n  "));
  process.exit(1);
}
console.log(`\nAll ${pools.length} pool file(s) valid.`);
if (checkOnly) process.exit(0);

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const { createClient } = await import("@supabase/supabase-js");
const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

let inserted = 0;
for (const { file, pool } of pools) {
  const rows = toRows(pool);
  const { data, error } = await db
    .from("pool_questions")
    .upsert(rows, { onConflict: "id", ignoreDuplicates: true })
    .select("id");
  if (error) {
    console.error(`${file}: ${error.message}`);
    process.exit(1);
  }
  inserted += data?.length ?? 0;
  console.log(`${file}: ${data?.length ?? 0} new question(s) inserted`);
}
console.log(`\nDone — ${inserted} question(s) inserted. Existing questions were left unchanged.`);
