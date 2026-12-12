// The student's "To review" list across every learning path they've worked in: a topic missed in a
// master test (and not at 100% on its topic test since), or a topic test not yet at 100%.
// "urgent" (shown red) means missed in a master test or a best topic score under 80%; the rest
// (80–99%) are amber. Urgent first, then lowest score first.

import { courses } from "@/lib/admin/course-groups";
import { resultPathId } from "@/lib/pools/path-topics";
import type { PathId } from "@/lib/paths/data";

interface TopicRow {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  path_id?: string | null;
}
interface MasterRow {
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
  pathId: string;
  pathLabel: string;
}

const pct = (s: number, t: number) => Math.round((s / Math.max(1, t)) * 100);

/** Results must be newest first. */
export function reviewList(topicResults: TopicRow[], masterResults: MasterRow[], visible: Set<string>): ReviewEntry[] {
  return classify(topicResults, masterResults, visible).review;
}

/** Topics at 100% on their topic test since they were last missed in a master test (or ever, if never missed). */
export function completedList(topicResults: TopicRow[], masterResults: MasterRow[], visible: Set<string>): ReviewEntry[] {
  return classify(topicResults, masterResults, visible).done;
}

function classify(topicResults: TopicRow[], masterResults: MasterRow[], visible: Set<string>) {
  const lastMissAt = new Map<string, string>();
  for (const r of masterResults) {
    const missed = new Set<string>(r.missed_topics ?? []);
    for (const [slug, sc] of Object.entries(r.topic_scores ?? {})) if (sc.total > 0 && sc.correct < sc.total) missed.add(slug);
    for (const slug of missed) if (!lastMissAt.has(slug)) lastMissAt.set(slug, r.created_at);
  }
  const bestOf = new Map<string, number>();
  for (const r of topicResults) {
    const since = lastMissAt.get(r.topic_slug);
    if (since && r.created_at <= since) continue;
    const key = `${r.subject}/${r.topic_slug}`;
    bestOf.set(key, Math.max(bestOf.get(key) ?? 0, pct(r.score, r.total)));
  }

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
        const best = bestOf.get(t.key);
        const missed = lastMissAt.has(t.slug) && best !== 100;
        const tried = best !== undefined && best < 100;
        if (best === 100) {
          seen.add(t.key);
          done.push({ key: t.key, title: t.title, href: `/topics/${t.subject}/${t.slug}?path=${c.id}`, missed: false, best, urgent: false, pathId: c.id, pathLabel: c.label });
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
          urgent: missed || (best !== undefined && best < 80),
          pathId: c.id,
          pathLabel: c.label,
        });
      }
    }
  }
  return { review: out.sort((a, b) => Number(b.urgent) - Number(a.urgent) || (a.best ?? -1) - (b.best ?? -1)), done };
}
