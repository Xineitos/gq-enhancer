import type { Metadata } from "next";
import { getAuthUser } from "@/lib/auth";
import { canAccessTopicOrCustom, customPathForTopic } from "@/lib/custom-master-paths";
import { redirect, notFound } from "next/navigation";
import { getTopicBySlug } from "@/lib/topics/data";
import PoolTest from "@/components/pool-topic-test";
import { topicAttempts, hasTopicPool } from "@/lib/pools/remaining";
import type { Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";
import { NotCoveredNotice } from "@/components/not-covered-notice";
import TestHeader from "@/components/test-header";
import TopicCrumbs from "@/components/topic-crumbs";
import { pathIncludesTopic, pathTopicTitle } from "@/lib/pools/path-topics";
import { reviewStatusBefore } from "@/lib/pools/review-status";

interface Props {
  params: Promise<{ subject: string; topic: string }>;
  /** path = learning path it was opened from; cp = custom master path it was opened from */
  searchParams: Promise<{ path?: string; cp?: string }>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ subject, topic: slug }, { path }] = await Promise.all([params, searchParams]);
  const name = (path && pathTopicTitle(path, subject, slug)) || getTopicBySlug(subject as Subject, slug)?.title || "Topic";
  return { title: `${name} topic test` };
}

export default async function TopicTestPage({ params, searchParams }: Props) {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const { subject, topic: topicSlug } = await params;
  // The learning path the student opened this topic from (shared topics appear in several).
  const { path: requested, cp } = await searchParams;
  const pathId = requested && pathIncludesTopic(requested, subject, topicSlug) ? requested : undefined;
  const custom = await customPathForTopic(user.id, cp, subject, topicSlug);
  const params2 = [pathId && `path=${pathId}`, custom && `cp=${custom.id}`].filter(Boolean).join("&");
  const pathQuery = params2 ? `?${params2}` : "";

  const topic = getTopicBySlug(subject as Subject, topicSlug);
  // Only topics with a question pool have a test. The old fixed variant tests (lib/tests) are retired:
  // they sent their correct answers to the browser as page props. Every covered topic that had one
  // now has an active pool; any topic without a pool shows a "no test yet" note instead. Both checks
  // read the same cached per-student pool summary, so this is one database call.
  // reviewStatus: where this topic stands on the student's review list before the test, and the next
  // topic of the path, so the results can say what the test changed and where to go next.
  const [usePool, attemptsMap, reviewStatus] = await Promise.all([
    hasTopicPool(user.id, subject, topicSlug),
    topicAttempts(user.id, [{ subject, slug: topicSlug }]),
    reviewStatusBefore(user.id, subject, topicSlug, pathId),
  ]);

  // Hidden when every learning path that lists this topic is hidden for the student.
  if (!topic || !getSubjectMeta(subject) || !(await canAccessTopicOrCustom(user.id, subject, topicSlug))) notFound();

  const meta = getSubjectMeta(subject)!;
  const attempts = usePool ? attemptsMap.get(`${subject}/${topicSlug}`) : undefined;
  const subjectLabel = meta.label;
  const subjectColor = meta.text;
  const subjectBg = meta.badge;

  // A topic shared between paths is shown under the name the student's path gives it.
  const title = (pathId && pathTopicTitle(pathId, subject, topicSlug)) || topic.title;

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0 space-y-6">
      {/* Breadcrumb */}
      <TopicCrumbs
        subject={subject}
        slug={topicSlug}
        title={title}
        pathId={pathId}
        custom={custom}
        titleHref={`/topics/${subject}/${topicSlug}${pathQuery}`}
        tail="Topic test"
      />

      {/* Header */}
      <TestHeader
        title={title}
        kicker={<>Topic test · {custom ? custom.name : subjectLabel}</>}
        badge={subjectBg}
        text={subjectColor}
        iconName={title}
        chips={
          usePool
            ? [`${attempts?.size ?? 10} questions`, "New questions each test", ...(attempts ? [`${attempts.left} of ${attempts.total} tests left`] : [])]
            : []
        }
      />

      {topic.notCovered && <NotCoveredNotice />}

      {/* Test */}
      {usePool ? (
        <PoolTest test={{ kind: "topic", subject, topicSlug, title, pathId, customPathId: custom?.id }} review={reviewStatus} />
      ) : (
        <p className="rounded-card border border-line bg-panel px-5 py-4 text-sm text-ink-muted">
          No test for this topic yet.
        </p>
      )}
    </div>
  );
}
