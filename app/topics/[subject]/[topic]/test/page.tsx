import { getAuthUser } from "@/lib/auth";
import { canAccessTopicOrCustom, customPathForTopic } from "@/lib/custom-master-paths";
import { redirect, notFound } from "next/navigation";
import { getTopicBySlug } from "@/lib/topics/data";
import { getTestBySlug } from "@/lib/tests";
import TopicTest from "@/components/topic-test";
import PoolTest from "@/components/pool-topic-test";
import { topicAttempts, hasTopicPool } from "@/lib/pools/remaining";
import type { Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";
import { NotCoveredNotice } from "@/components/not-covered-notice";
import TestHeader from "@/components/test-header";
import TopicCrumbs from "@/components/topic-crumbs";
import { pathIncludesTopic, pathTopicTitle } from "@/lib/pools/path-topics";

interface Props {
  params: Promise<{ subject: string; topic: string }>;
  /** path = learning path it was opened from; cp = custom master path it was opened from */
  searchParams: Promise<{ path?: string; cp?: string }>;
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
  const testSet = getTestBySlug(subject, topicSlug);
  // Topics with a question pool use pool tests; the rest keep their fixed variant tests. Both checks
  // read the same cached per-student pool summary, so this is one database call.
  const [usePool, attemptsMap] = await Promise.all([
    hasTopicPool(user.id, subject, topicSlug),
    topicAttempts(user.id, [{ subject, slug: topicSlug }]),
  ]);

  // Hidden when every learning path that lists this topic is hidden for the student.
  if (!topic || !getSubjectMeta(subject) || (!testSet && !usePool) || !(await canAccessTopicOrCustom(user.id, subject, topicSlug))) notFound();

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
            : ["10 questions", "New variant each attempt"]
        }
      />

      {topic.notCovered && <NotCoveredNotice />}

      {/* Test */}
      {usePool ? (
        <PoolTest test={{ kind: "topic", subject, topicSlug, title, pathId, customPathId: custom?.id }} />
      ) : (
        <TopicTest
          variants={testSet!.variants}
          subject={subject}
          topicSlug={topicSlug}
          topicTitle={title}
        />
      )}
    </div>
  );
}
