// One rule for a student's progress on a topic, used by every page that shows it (dashboard, profile,
// learning paths, topic lessons, admin student view), so a topic can't be red in one place and
// "Mastered" in another.
//
// Topics are keyed "subject/slug" (the same slug can exist under more than one subject).
//
// MISSED — the student's LATEST attempt of some master test that covers the topic got it wrong
//   (topic_scores correct < total for its slug, or the slug is in missed_topics when there is no
//   score for it), and they haven't scored 100% on the topic's topic test AFTER that attempt.
//   Older attempts of a master test no longer count once it has been retaken: if the latest attempt
//   gets the topic right, that test's earlier miss is forgotten. A miss counts on every path that
//   lists the topic (a miss in .NET's JavaScript master also shows on Full Stack's same topic).
//   "Master tests" are:
//   - path / custom-course masters, one per test_key "pathId:domainSlug" (slugs are mapped to their
//     subject through the test's spec, since linked topics live under another subject);
//   - the original fixed masters (test_key null), one per subject "javascript" | "react" |
//     "combined" (combined covers both; its slugs are matched against the JavaScript / React topics).
// MASTERED — the best topic-test score counted (see below) is 100.
// TRIED (in progress) — not mastered, but has a counted topic score below 100, or is missed.
//
// Which topic scores count: when the topic's latest relevant master attempts missed it, only topic
// tests taken after the most recent of those misses; otherwise every topic test ever taken.
// The best score shown on cards and tiles is that best: best since the last miss when there is one
// (undefined when no topic test was taken since), else best ever.

import { getMasterSpec, type MasterSpec } from "@/lib/pools/master";
import { learningPaths } from "@/lib/paths/data";
import { getTopicBySlug, type Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";

export interface ProgressTopicResult {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
}

export interface ProgressMasterResult {
  /** "javascript" | "react" | "combined" for the original fixed masters (test_key null) */
  subject?: string | null;
  /** "pathId:domainSlug" for path / custom-course masters; null for the original fixed ones */
  test_key?: string | null;
  created_at: string;
  missed_topics?: string[] | null;
  topic_scores?: Record<string, { correct: number; total: number }> | null;
}

export interface TopicProgress {
  /** Best topic-test % counted: since the last miss when missed in a latest master attempt, else ever. */
  best?: number;
  /** Missed in the latest attempt of a master test, not cleared by 100% on the topic test since. */
  missed: boolean;
  /** Counted best score is 100. */
  mastered: boolean;
  /** In progress: not mastered, but has a counted score below 100 or is missed. */
  tried: boolean;
  /** Name of the master test whose latest attempt missed it most recently (only when missed). */
  missedIn?: string;
  /** When that attempt was taken (only when missed). */
  missedAt?: string;
  /** Ids of every master test whose latest attempt missed it (test_key, or "legacy:<subject>"); only when missed. */
  missedTests: string[];
}

export type ProgressMap = Map<string, TopicProgress>;

const pct = (score: number, total: number) => Math.round((score / Math.max(1, total)) * 100);

/** The id a master attempt is grouped under: its test_key, or "legacy:<subject>" for the original fixed masters. */
export function masterTestId(r: ProgressMasterResult): string | null {
  if (r.test_key) return r.test_key;
  return r.subject ? `legacy:${r.subject}` : null;
}

const specCache = new Map<string, MasterSpec | null>();
function specOf(testKey: string): MasterSpec | null {
  if (!specCache.has(testKey)) {
    const [pathId, domainSlug] = testKey.split(":");
    specCache.set(testKey, pathId && domainSlug ? getMasterSpec(pathId, domainSlug) : null);
  }
  return specCache.get(testKey)!;
}

/** Slugs one master attempt got wrong: topic_scores when it has a score for the slug, else missed_topics. */
function missedSlugs(r: ProgressMasterResult): string[] {
  const scores = r.topic_scores ?? {};
  const out = new Set<string>();
  for (const [slug, sc] of Object.entries(scores)) if (sc.total > 0 && sc.correct < sc.total) out.add(slug);
  for (const slug of r.missed_topics ?? []) if (!scores[slug]) out.add(slug);
  return [...out];
}

/** "subject/slug" keys of the topics a master attempt's slug can stand for. */
function topicKeysFor(r: ProgressMasterResult, slug: string): string[] {
  if (r.test_key) {
    const spec = specOf(r.test_key);
    if (spec) {
      const hits = spec.topics.filter((t) => t.slug === slug).map((t) => `${t.subject}/${t.slug}`);
      if (hits.length > 0) return hits;
    }
    // The spec changed since the attempt (domain renamed, topic removed): look the slug up in the path.
    const pathId = r.test_key.split(":")[0];
    const t = learningPaths.find((p) => p.id === pathId)?.topics.find((x) => x.slug === slug || x.link?.slug === slug);
    if (t?.link && t.link.slug === slug) return [`${t.link.subject}/${t.link.slug}`];
    return [`${pathId}/${slug}`];
  }
  const subject = r.subject;
  if (!subject) return [];
  const candidates = subject === "combined" ? ["javascript", "react"] : [subject];
  const hit = candidates.find((s) => getTopicBySlug(s as Subject, slug));
  return hit ? [`${hit}/${slug}`] : subject === "combined" ? [] : [`${subject}/${slug}`];
}

/** Display name of a master test, e.g. "Java Master" or "Full GQ Master". */
export function masterTestName(r: ProgressMasterResult): string {
  if (r.test_key) {
    const spec = specOf(r.test_key);
    return spec ? `${spec.domain.name} Master` : "Master";
  }
  if (r.subject === "combined") return "Full GQ Master";
  return `${getSubjectMeta(r.subject ?? "")?.label ?? r.subject ?? ""} Master`.trim();
}

/** The latest attempt of every master test (any order in, one row per test out). */
export function latestMasterAttempts<T extends ProgressMasterResult>(masterResults: T[]): Map<string, T> {
  const latest = new Map<string, T>();
  for (const r of masterResults) {
    const id = masterTestId(r);
    if (!id) continue;
    const cur = latest.get(id);
    if (!cur || r.created_at > cur.created_at) latest.set(id, r);
  }
  return latest;
}

/**
 * Progress per "subject/slug" for every topic the student has a topic result for or that a latest
 * master attempt missed. Topics with neither are absent (not started). Results can be in any order.
 */
export function topicProgress(topicResults: ProgressTopicResult[], masterResults: ProgressMasterResult[]): ProgressMap {
  // Misses from the latest attempt of each master test.
  const misses = new Map<string, { at: string; name: string; tests: string[] }>();
  for (const [id, r] of latestMasterAttempts(masterResults)) {
    for (const slug of missedSlugs(r)) {
      for (const key of topicKeysFor(r, slug)) {
        const m = misses.get(key);
        if (!m) misses.set(key, { at: r.created_at, name: masterTestName(r), tests: [id] });
        else {
          if (!m.tests.includes(id)) m.tests.push(id);
          if (r.created_at > m.at) Object.assign(m, { at: r.created_at, name: masterTestName(r) });
        }
      }
    }
  }

  const byKey = new Map<string, ProgressTopicResult[]>();
  for (const r of topicResults) {
    const key = `${r.subject}/${r.topic_slug}`;
    const list = byKey.get(key);
    if (list) list.push(r);
    else byKey.set(key, [r]);
  }

  const out: ProgressMap = new Map();
  for (const key of new Set([...byKey.keys(), ...misses.keys()])) {
    const miss = misses.get(key);
    // Only topic tests after the most recent miss count; with no miss, every one counts.
    const counted = (byKey.get(key) ?? []).filter((r) => !miss || r.created_at > miss.at);
    const best = counted.length ? Math.max(...counted.map((r) => pct(r.score, r.total))) : undefined;
    const mastered = best === 100;
    const missed = !!miss && !mastered;
    out.set(key, {
      best,
      missed,
      mastered,
      tried: !mastered && (best !== undefined || missed),
      missedIn: missed ? miss!.name : undefined,
      missedAt: missed ? miss!.at : undefined,
      missedTests: missed ? miss!.tests : [],
    });
  }
  return out;
}

/** Topics of a master test that are still missed and that this test's latest attempt missed. */
export function stillMissedIn<T extends { subject: string; slug: string }>(progress: ProgressMap, testId: string, topics: T[]): T[] {
  return topics.filter((t) => {
    const p = progress.get(`${t.subject}/${t.slug}`);
    return !!p?.missed && p.missedTests.includes(testId);
  });
}
