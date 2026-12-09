import { getAuthUser } from "@/lib/auth";
import { getLearningPath } from "@/lib/paths/data";
import { canAccessTopic } from "@/lib/paths/access";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getTopicBySlug } from "@/lib/topics/data";
import { getTestBySlug } from "@/lib/tests";
import TopicTest from "@/components/topic-test";
import PoolTest from "@/components/pool-topic-test";
import { topicAttempts, hasTopicPool } from "@/lib/pools/remaining";
import type { Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";
import { NotCoveredNotice } from "@/components/not-covered-notice";
import { pathIncludesTopic } from "@/lib/pools/path-topics";

interface Props {
  params: Promise<{ subject: string; topic: string }>;
  searchParams: Promise<{ path?: string }>;
}

export default async function TopicTestPage({ params, searchParams }: Props) {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const { subject, topic: topicSlug } = await params;
  // The learning path the student opened this topic from (shared topics appear in several).
  const requested = (await searchParams).path;
  const pathId = requested && pathIncludesTopic(requested, subject, topicSlug) ? requested : undefined;
  const pathQuery = pathId ? `?path=${pathId}` : "";

  const topic = getTopicBySlug(subject as Subject, topicSlug);
  const testSet = getTestBySlug(subject, topicSlug);
  // Topics with a question pool use pool tests; the rest keep their fixed variant tests. Both checks
  // read the same cached per-student pool summary, so this is one database call.
  const [usePool, attemptsMap] = await Promise.all([
    hasTopicPool(user.id, subject, topicSlug),
    topicAttempts(user.id, [{ subject, slug: topicSlug }]),
  ]);

  // Hidden when every learning path that lists this topic is hidden for the student.
  if (!topic || !getSubjectMeta(subject) || (!testSet && !usePool) || !(await canAccessTopic(user.id, subject, topicSlug))) notFound();

  const meta = getSubjectMeta(subject)!;
  const attempts = usePool ? attemptsMap.get(`${subject}/${topicSlug}`) : undefined;
  const subjectLabel = meta.label;
  const subjectColor = meta.text;
  const subjectBg = meta.badge;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-ink-muted mb-8">
        <Link href={meta.sectionHref} className="hover:text-ink transition-colors">{meta.sectionLabel}</Link>
        <span>/</span>
        <span className={subjectColor}>{subjectLabel}</span>
        <span>/</span>
        <Link href={`/topics/${subject}/${topicSlug}${pathQuery}`} className="hover:text-ink transition-colors">
          {topic.title}
        </Link>
        <span>/</span>
        <span className="text-ink-muted">Topic Test</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold ${subjectBg} ${subjectColor}`}>
            {subjectLabel}
          </div>
          {meta.learningPath && (
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-warning/40 bg-warning-tint text-warning text-xs font-semibold">
              {getLearningPath(subject)?.custom ? "Custom course" : "GQ Learning Path"}
            </div>
          )}
        </div>
        <h1 className="text-3xl font-bold text-ink mb-2">{topic.title}</h1>
        <p className="text-ink-muted text-sm mb-1">Topic Test</p>
        <p className="text-ink-muted text-xs">
          {usePool
            ? `10 questions · Answer all questions then submit · New questions each test${attempts ? ` · ${attempts.left} of ${attempts.total} tests left` : ""}`
            : "10 questions · Answer all questions then submit · New variant each attempt"}
        </p>
      </div>

      {topic.notCovered && <NotCoveredNotice />}

      {/* Test */}
      {usePool ? (
        <PoolTest test={{ kind: "topic", subject, topicSlug, title: topic.title, pathId }} />
      ) : (
        <TopicTest
          variants={testSet!.variants}
          subject={subject}
          topicSlug={topicSlug}
          topicTitle={topic.title}
        />
      )}
    </div>
  );
}
