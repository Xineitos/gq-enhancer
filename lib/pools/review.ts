// Topics a student should review, per master test (skill domain) of one learning path. Uses the
// shared progress rule (lib/pools/progress.ts): a topic of the domain's master test is listed when
// it is missed — the latest attempt of any master test covering it got it wrong and the student
// hasn't scored 100% on its topic test since. Used by the learning path page and the topic lesson page.

import { masterSpecsForPath, type MasterSpec, type MasterTopic } from "@/lib/pools/master";
import { topicProgress, type ProgressMasterResult, type ProgressTopicResult } from "@/lib/pools/progress";

/** Pass every master result of the student (any path and the original fixed masters), not just this path's. */
export type ReviewMasterResult = ProgressMasterResult;
export type ReviewTopicResult = ProgressTopicResult;

export interface ReviewTopic extends MasterTopic {
  /** When the latest master attempt that missed it was taken */
  missedAt: string;
  /** Name of that master test */
  missedIn: string;
}

/**
 * Per master test (spec key) of one learning path: its topics that are missed. Specs with nothing
 * to review are left out.
 */
export function reviewByDomain(
  pathId: string,
  masterResults: ReviewMasterResult[],
  topicResults: ReviewTopicResult[]
): Map<string, { spec: MasterSpec; topics: ReviewTopic[] }> {
  const progress = topicProgress(topicResults, masterResults);
  const out = new Map<string, { spec: MasterSpec; topics: ReviewTopic[] }>();
  for (const spec of masterSpecsForPath(pathId)) {
    const topics: ReviewTopic[] = [];
    for (const t of spec.topics) {
      const p = progress.get(`${t.subject}/${t.slug}`);
      if (p?.missed) topics.push({ ...t, missedAt: p.missedAt!, missedIn: p.missedIn! });
    }
    if (topics.length > 0) out.set(spec.key, { spec, topics });
  }
  return out;
}
