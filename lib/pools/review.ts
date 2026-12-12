// Topics a student should review because of their domain master tests. A topic counts when it was
// missed in the latest attempt of its domain's master test and the student hasn't scored 100% on
// its topic test since that attempt. Used by the dashboard and the learning path pages.

import { masterSpecsForPath, type MasterSpec, type MasterTopic } from "@/lib/pools/master";

export interface ReviewMasterResult {
  test_key: string | null;
  created_at: string;
  missed_topics: string[] | null;
  topic_scores: Record<string, { correct: number; total: number }> | null;
}

export interface ReviewTopicResult {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
}

export interface ReviewTopic extends MasterTopic {
  /** When the latest master test missed it */
  missedAt: string;
}

/** Slugs missed in one master attempt (topic_scores, else the stored missed_topics list). */
function missedIn(r: ReviewMasterResult, spec: MasterSpec): Set<string> {
  const scores = r.topic_scores ?? {};
  return new Set(
    spec.topics
      .filter((t) => {
        const sc = scores[t.slug];
        return sc ? sc.total > 0 && sc.correct < sc.total : (r.missed_topics ?? []).includes(t.slug);
      })
      .map((t) => t.slug)
  );
}

/**
 * Per master test (spec key) of one learning path: the topics to review. Specs the student hasn't
 * taken, or with nothing left to review, are left out.
 */
export function reviewByDomain(
  pathId: string,
  masterResults: ReviewMasterResult[],
  topicResults: ReviewTopicResult[]
): Map<string, { spec: MasterSpec; topics: ReviewTopic[] }> {
  const out = new Map<string, { spec: MasterSpec; topics: ReviewTopic[] }>();
  for (const spec of masterSpecsForPath(pathId)) {
    const latest = masterResults
      .filter((r) => r.test_key === spec.key)
      .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))[0];
    if (!latest) continue;
    const missed = missedIn(latest, spec);
    const topics = spec.topics
      .filter((t) => missed.has(t.slug))
      .filter(
        (t) =>
          !topicResults.some(
            (r) => r.subject === t.subject && r.topic_slug === t.slug && r.created_at > latest.created_at && r.total > 0 && r.score === r.total
          )
      )
      .map((t) => ({ ...t, missedAt: latest.created_at }));
    if (topics.length > 0) out.set(spec.key, { spec, topics });
  }
  return out;
}
