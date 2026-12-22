// Which learning paths a student has started, and which one is their current path. One rule for the
// Dashboard ("Path progress", "Your learning paths") and the Learning Paths page (the path it opens on
// and the "Your paths" group in the path menu), so both always agree.
//
//   started — a path the student has taken a test in: a topic test taken from it (older results
//             without a path count towards the topic's home path, see resultPathId) or one of its
//             master tests. Lesson activity isn't counted: lessons are stored per topic, not per
//             path, so a lesson shared by several paths can't say which one it was opened from.
//   current — the started path of the student's most recent test (topic or master), among the paths
//             they can still open. None when they haven't taken a test yet.

import { resultPathId } from "@/lib/pools/path-topics";

export interface StartedTopicResult {
  subject: string;
  topic_slug: string;
  created_at: string;
  /** Learning path the test was taken from (null on older results) */
  path_id?: string | null;
}

export interface StartedMasterResult {
  /** "pathId:domainSlug" for path masters; null for the original fixed ones */
  test_key?: string | null;
  created_at: string;
}

/** Paths the student has taken a test in (not filtered by what they can open). */
export function startedPathIds(topicResults: StartedTopicResult[], masterResults: StartedMasterResult[]): Set<string> {
  return new Set<string>([
    ...topicResults.map((r) => resultPathId(r)),
    ...masterResults.flatMap((r) => (r.test_key ? [r.test_key.split(":")[0]] : [])),
  ]);
}

const newest = <T extends { created_at: string }>(rows: T[]): T | undefined =>
  rows.reduce<T | undefined>((a, r) => (!a || r.created_at > a.created_at ? r : a), undefined);

/**
 * The path to continue: the one the most recent result was taken from — a master test when it is
 * newer than the latest topic test, else the latest topic test. Only paths in `canOpen` count; when
 * the newest result's path can't be opened any more, the latest topic test's path is tried next.
 */
export function currentPathId(
  topicResults: StartedTopicResult[],
  masterResults: StartedMasterResult[],
  canOpen: (pathId: string) => boolean
): string | undefined {
  const latestTopic = newest(topicResults);
  const latestMaster = newest(masterResults.filter((r) => !!r.test_key));
  if (latestMaster && (!latestTopic || latestMaster.created_at > latestTopic.created_at)) {
    const id = latestMaster.test_key!.split(":")[0];
    if (canOpen(id)) return id;
  }
  if (latestTopic) {
    const id = resultPathId(latestTopic);
    if (canOpen(id)) return id;
  }
  return undefined;
}
