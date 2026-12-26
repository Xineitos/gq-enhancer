// Import the Academy feedback form exports into learner_reviews (migration 025).
//
//   node scripts/import-reviews.mjs "<lead reviews.csv>" "<peer reviews.csv>"
//
// Either file can come first: a file with a "Learner" column is the team lead / support lead form,
// one with "Person reviewed" is the peer form. Re-running is safe (rows upsert on entry id + person).
// The CSVs hold personal feedback: keep them out of this repo (it's public).

import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

for (const l of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const m = l.match(/^([A-Z_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
}
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

/** RFC 4180 CSV: quoted fields can hold commas, quotes ("") and new lines. */
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((x) => x.trim()));
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? "").trim()])));
}

export const personKey = (name) => name.toLowerCase().replace(/[^a-z]/g, "");

// Columns that aren't answers to a question.
const META = new Set(["Submitted (UTC)", "Week ending", "Team", "Reviewer", "Reviewer role", "Learner", "Person reviewed", "Status", "Learner role", "Their role", "Average rating (1-5)", "Entry ID"]);
const EMPTY = new Set(["", "-", "--", "..", "...", "n/a", "N/A", "na"]);

function toRow(r) {
  const lead = "Learner" in r;
  const person = lead ? r["Learner"] : r["Person reviewed"];
  const ratings = {};
  const answers = {};
  for (const [k, v] of Object.entries(r)) {
    if (META.has(k) || EMPTY.has(v) || EMPTY.has(v.toLowerCase())) continue;
    if (/^[1-5]$/.test(v)) ratings[k] = Number(v);
    else if (v !== "Can't assess") answers[k] = v;
  }
  const avg = Number(r["Average rating (1-5)"]);
  return {
    id: `${r["Entry ID"]}:${personKey(person)}`,
    kind: lead ? "lead" : "peer",
    submitted_at: r["Submitted (UTC)"].replace(" ", "T") + ":00Z",
    week_ending: r["Week ending"] || null,
    team: r["Team"] || null,
    reviewer: r["Reviewer"],
    reviewer_role: lead ? r["Reviewer role"] || null : null,
    person,
    person_key: personKey(person),
    person_role: lead ? r["Learner role"] || null : r["Their role"] || null,
    status: lead ? r["Status"] || null : null,
    ratings,
    answers,
    avg: Number.isFinite(avg) && r["Average rating (1-5)"] !== "" ? avg : null,
  };
}

const files = process.argv.slice(2);
if (!files.length) {
  console.error('Usage: node scripts/import-reviews.mjs "<lead reviews.csv>" "<peer reviews.csv>"');
  process.exit(1);
}
let total = 0;
for (const f of files) {
  const rows = parseCsv(readFileSync(f, "utf8")).filter((r) => r["Entry ID"]).map(toRow);
  if (process.env.DRY) {
    console.log(f.split(/[\\/]/).pop(), rows.length, "rows;", new Set(rows.map((r) => r.person_key)).size, "people");
    console.log(JSON.stringify(rows[0], null, 1).slice(0, 700));
    continue;
  }
  const { error } = await sb.from("learner_reviews").upsert(rows, { onConflict: "id" });
  if (error) {
    console.error(`${f}: ${error.message}`);
    process.exit(1);
  }
  console.log(`${f.split(/[\\/]/).pop()}: ${rows.length} rows (${rows[0]?.kind ?? "?"} reviews)`);
  total += rows.length;
}
console.log(`Imported ${total} rows.`);
