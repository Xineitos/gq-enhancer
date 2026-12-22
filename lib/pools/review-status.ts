// Where a topic stood on the student's "To review" list BEFORE they take its topic test, so the
// results screen can say what the test changed ("cleared from your review list", "stays on it") and
// offer the next topic of the learning path. Server-only: reads the student's own results.
//
// The review list is the one on the profile page (lib/pools/review-list.ts), built from the shared
// progress rule (lib/pools/progress.ts): tried and not at 100%, or missed in a master test.

import { createClient } from "@/lib/supabase/server";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { visiblePathIds } from "@/lib/paths/access";
import { learningPaths, type PathId } from "@/lib/paths/data";
import { reviewList } from "@/lib/pools/review-list";
import { topicProgress } from "@/lib/pools/progress";
import { pathTopicGroups } from "@/lib/pools/path-topics";

export interface NextTopic {
  title: string;
  href: string;
}

export interface ReviewStatus {
  /** The topic was on the review list before this test. */
  wasOnReview: boolean;
  /** The topic was already at 100% before this test. */
  wasMastered: boolean;
  /** Topics on the review list before this test (this one included when it was on it). */
  reviewCount: number;
  /** The next topic in the learning path the student hasn't got to 100% yet (only with a path). */
  nextTopic?: NextTopic;
}

interface TopicRow {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  path_id: string | null;
}
interface MasterRow {
  subject: string | null;
  test_key: string | null;
  created_at: string;
  missed_topics: string[] | null;
  topic_scores: Record<string, { correct: number; total: number }> | null;
}

export async function reviewStatusBefore(userId: string, subject: string, slug: string, pathId?: string): Promise<ReviewStatus> {
  const supabase = await createClient();
  // Paged (fetchAll) like the profile page: PostgREST returns at most 1000 rows per request.
  const [{ data: topicResults }, { data: masterResults }, visible] = await Promise.all([
    fetchAll<TopicRow>((from, to) =>
      supabase
        .from("topic_test_results")
        .select("subject, topic_slug, score, total, created_at, path_id")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id")
        .range(from, to)
    ),
    fetchAll<MasterRow>((from, to) =>
      supabase
        .from("master_test_results")
        .select("subject, test_key, created_at, missed_topics, topic_scores")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id")
        .range(from, to)
    ),
    visiblePathIds(userId),
  ]);

  const key = `${subject}/${slug}`;
  const review = reviewList(topicResults, masterResults, visible);
  const progress = topicProgress(topicResults, masterResults);

  // Next topic: the first one after this topic, in path order, that isn't at 100% yet.
  let nextTopic: NextTopic | undefined;
  const path = pathId && visible.has(pathId as PathId) ? learningPaths.find((p) => p.id === pathId) : undefined;
  if (path) {
    const topics = pathTopicGroups(path).flatMap((g) => g.topics);
    const at = topics.findIndex((t) => t.subject === subject && t.slug === slug);
    const next = at < 0 ? undefined : topics.slice(at + 1).find((t) => !progress.get(`${t.subject}/${t.slug}`)?.mastered);
    if (next) nextTopic = { title: next.title, href: `/topics/${next.subject}/${next.slug}?path=${path.id}` };
  }

  return {
    wasOnReview: review.some((r) => r.key === key),
    wasMastered: !!progress.get(key)?.mastered,
    reviewCount: review.length,
    nextTopic,
  };
}
