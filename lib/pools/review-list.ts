// The student's "To review" list across every learning path they've worked in: a topic missed in a
// master test (and not at 100% on its topic test since), or a topic test not yet at 100%.
// tone: red when missed in a master test or a best topic score under 60%, amber at 60–79%, green at
// 80–99% (the app-wide score colours; 100% topics go to the completed list). Red first, then lowest
// score first.

import { courses } from "@/lib/admin/course-groups";
import { resultPathId } from "@/lib/pools/path-topics";
import type { PathId } from "@/lib/paths/data";
import { topicProgress } from "@/lib/pools/progress";

interface TopicRow {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  path_id?: string | null;
}
interface MasterRow {
  /** "javascript" | "react" | "combined" for the original fixed masters (test_key null) */
  subject?: string | null;
  test_key?: string | null;
  created_at: string;
  missed_topics?: string[] | null;
  topic_scores?: Record<string, { correct: number; total: number }> | null;
}

export interface ReviewEntry {
  key: string;
  title: string;
  href: string;
  /** Missed in a master test and not at 100% on the topic test since. */
  missed: boolean;
  /** Best topic-test score (since the last master miss, when there was one). */
  best?: number;
  urgent: boolean;
  /** Tile colour: danger (missed or under 60%), warning (60–79%), success (80–99%). */
  tone: "danger" | "warning" | "success";
  pathId: string;
  pathLabel: string;
}

/** Results can be in any order; pass every master result (legacy ones need their subject). */
export function reviewList(topicResults: TopicRow[], masterResults: MasterRow[], visible: Set<string>): ReviewEntry[] {
  return classify(topicResults, masterResults, visible).review;
}

/** Topics at 100% on their topic test since they were last missed in a master test (or ever, if never missed). */
export function completedList(topicResults: TopicRow[], masterResults: MasterRow[], visible: Set<string>): ReviewEntry[] {
  return classify(topicResults, masterResults, visible).done;
}

function classify(topicResults: TopicRow[], masterResults: MasterRow[], visible: Set<string>) {
  // The shared progress rule (lib/pools/progress.ts): missed / at 100% / best since the last miss.
  const progress = topicProgress(topicResults, masterResults);

  const active = new Set<string>([
    ...topicResults.map((r) => resultPathId(r)),
    ...masterResults.flatMap((r) => (r.test_key ? [r.test_key.split(":")[0]] : [])),
  ]);
  const seen = new Set<string>();
  const out: ReviewEntry[] = [];
  const done: ReviewEntry[] = [];
  for (const c of courses.filter((c) => active.has(c.id) && visible.has(c.id as PathId))) {
    for (const g of c.groups) {
      for (const t of g.topics) {
        if (seen.has(t.key)) continue;
        const p = progress.get(t.key);
        const best = p?.best;
        const missed = !!p?.missed;
        const tried = !!p?.tried;
        if (p?.mastered) {
          seen.add(t.key);
          done.push({ key: t.key, title: t.title, href: `/topics/${t.subject}/${t.slug}?path=${c.id}`, missed: false, best, urgent: false, tone: "success", pathId: c.id, pathLabel: c.label });
          continue;
        }
        if (!missed && !tried) continue;
        seen.add(t.key);
        out.push({
          key: t.key,
          title: t.title,
          href: `/topics/${t.subject}/${t.slug}?path=${c.id}`,
          missed,
          best,
          urgent: missed || best === undefined || best < 60,
          tone: missed || best === undefined || best < 60 ? "danger" : best < 80 ? "warning" : "success",
          pathId: c.id,
          pathLabel: c.label,
        });
      }
    }
  }
  return { review: out.sort((a, b) => Number(b.urgent) - Number(a.urgent) || (a.best ?? -1) - (b.best ?? -1)), done };
}
