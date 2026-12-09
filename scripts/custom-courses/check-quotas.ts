// Checks a custom course's master pools against the per-topic quotas the master test draws.
// Usage (repo root): npx tsx scripts/custom-courses/check-quotas.ts <pathId>
// With no pool files yet, prints the counts each master pool needs (topic: quota × 3).
import { existsSync } from "node:fs";
import { masterSpecsForPath } from "../../lib/pools/master";

async function main() {
  const pathId = process.argv[2];
  if (!pathId) throw new Error("Usage: npx tsx scripts/custom-courses/check-quotas.ts <pathId>");
  let bad = 0;
  for (const s of masterSpecsForPath(pathId)) {
    const file = `./pools/${pathId}/master-${s.domainSlug}.ts`;
    console.log(`${s.domainSlug} (${s.poolSize}): ${s.topics.map((t) => `${t.slug}=${t.quota * 3}`).join(" ")}`);
    if (!existsSync(file)) continue;
    const { pool } = await import(`../../pools/${pathId}/master-${s.domainSlug}.ts`);
    for (const t of s.topics) {
      const n = pool.questions.filter((x: { topic: string }) => x.topic === t.slug).length;
      if (n !== t.quota * 3) { bad++; console.log(`  MISMATCH ${t.slug}: ${n}, needs ${t.quota * 3}`); }
    }
    const known = new Set(s.topics.map((t) => t.slug));
    const stray = pool.questions.filter((x: { topic: string }) => !known.has(x.topic)).length;
    if (stray) { bad++; console.log(`  ${stray} question(s) with a topic not in this domain`); }
  }
  console.log(bad ? `${bad} problem(s)` : "quotas OK");
}
main();
