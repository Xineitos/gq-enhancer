// One topic count for a learning path, used on every screen (Learning Paths, Dashboard, admin
// Learning paths), so the same path never shows 26 in one place, 36 in another and 42 in a third.
//
//   topics  — what a student can open and be tested on: the path's covered topics (its own and ones
//             linked from another subject) plus area extras from other paths, each counted once.
//             This is pathTopicGroups(), the list the topic cards, stats and tests already use.
//   planned — topics on the curriculum that aren't covered yet (notCovered): shown only as "planned".

import type { LearningPath } from "@/lib/paths/data";
import { pathTopicGroups } from "@/lib/pools/path-topics";

export interface PathTopicCount {
  topics: number;
  planned: number;
}

export function pathTopicCount(path: LearningPath): PathTopicCount {
  return {
    topics: pathTopicGroups(path).reduce((n, g) => n + g.topics.length, 0),
    planned: path.topics.filter((t) => t.notCovered).length,
  };
}

/** "36 topics" or "36 topics · 6 planned". */
export function topicCountLabel(c: PathTopicCount): string {
  return `${c.topics} topic${c.topics === 1 ? "" : "s"}${c.planned ? ` · ${c.planned} planned` : ""}`;
}
