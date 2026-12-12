// Domain master tests: one per skill domain of a learning path (e.g. Java Engineer → Java,
// Spring Framework, Unix). 40 questions per test, 3 tests per student, drawn from a master pool.

import { learningPaths, type LearningPath, type PathDomain } from "@/lib/paths/data";
import { hasRealLesson } from "@/lib/lessons/paths";

export const MASTER_TEST_SIZE = 40;
export const MASTER_ATTEMPTS = 3;

export function slugify(s: string): string {
  return s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export interface MasterTopic {
  /** Where the topic's questions are stored (linked topics live under another subject) */
  subject: string;
  slug: string;
  title: string;
  area: string;
  /** Questions this topic contributes to each master test */
  quota: number;
}

export interface MasterSpec {
  key: string; // `${pathId}:${domainSlug}` — stored as the session/history topic key and test_key
  sessionTopic: string; // `master:${domainSlug}`
  path: LearningPath;
  domain: PathDomain;
  domainSlug: string;
  topics: MasterTopic[];
  /** Questions the master pool needs: quota × attempts per topic, 120 total */
  poolSize: number;
}

/**
 * Split 40 questions evenly across the domain's GQ-covered topics. The remainder goes one at a
 * time to topics taken round-robin across learning areas, so no single area is favoured.
 */
function quotas(topics: Omit<MasterTopic, "quota">[]): MasterTopic[] {
  const base = Math.floor(MASTER_TEST_SIZE / topics.length);
  let remainder = MASTER_TEST_SIZE % topics.length;
  const out = topics.map((t) => ({ ...t, quota: base }));
  const areas = [...new Set(out.map((t) => t.area))].map((a) => out.filter((t) => t.area === a));
  for (let round = 0; remainder > 0; round++) {
    for (const area of areas) {
      if (remainder === 0) break;
      if (area[round]) {
        area[round].quota++;
        remainder--;
      }
    }
  }
  return out;
}

export function getMasterSpec(pathId: string, domainSlug: string): MasterSpec | null {
  const path = learningPaths.find((p) => p.id === pathId);
  const domain = path?.domains.find((d) => slugify(d.name) === domainSlug);
  if (!path || !domain) return null;
  const topics = domain.areas
    .flatMap((a) => a.topics)
    .filter((t) => !t.notCovered)
    // A path's own topic only counts once it has a lesson (and so a topic test) — master tests
    // shouldn't ask about topics students can't study yet. Linked topics always have content.
    .filter((t) => !!t.link || hasRealLesson(path.id, t.slug))
    .map((t) => ({ subject: t.link?.subject ?? path.id, slug: t.link?.slug ?? t.slug, title: t.title, area: t.area, at: t.curriculumIndex }));
  if (topics.length === 0) return null;
  // Quotas are worked out in curriculum order (the study order shown to students can differ), then
  // returned in display order.
  const byCurriculum = [...topics].sort((a, b) => a.at - b.at);
  const strip = (t: (typeof topics)[number]) => ({ subject: t.subject, slug: t.slug, title: t.title, area: t.area });
  const quotaOf = new Map(quotas(byCurriculum.map(strip)).map((t) => [`${t.subject}/${t.slug}`, t.quota]));
  const withQuotas: MasterTopic[] = topics.map((t) => ({ ...strip(t), quota: quotaOf.get(`${t.subject}/${t.slug}`)! }));
  return {
    key: `${path.id}:${domainSlug}`,
    sessionTopic: `master:${domainSlug}`,
    path,
    domain,
    domainSlug,
    topics: withQuotas,
    poolSize: withQuotas.reduce((n, t) => n + t.quota * MASTER_ATTEMPTS, 0),
  };
}

/**
 * True when a master test can be started: every topic has at least its quota of active master
 * questions, i.e. enough for one test. This is the rule startMasterTest checks before drawing, and
 * every page that shows a master as available / "soon" uses it (through masterAttempts), so a page
 * never offers a test that can't start or hides one that can. (The admin Question Bank's "fully
 * stocked" check — quota × MASTER_ATTEMPTS per topic — is a different, stricter goal for admins.)
 * `activeOf` gives the active master-question count for a topic.
 */
export function masterStocked(spec: MasterSpec, activeOf: (subject: string, slug: string) => number): boolean {
  return spec.topics.every((t) => activeOf(t.subject, t.slug) >= t.quota);
}

/** Every domain of a path that has GQ-covered topics, with its master spec. */
export function masterSpecsForPath(pathId: string): MasterSpec[] {
  const path = learningPaths.find((p) => p.id === pathId);
  if (!path) return [];
  return path.domains.map((d) => getMasterSpec(pathId, slugify(d.name))).filter((s): s is MasterSpec => !!s);
}
