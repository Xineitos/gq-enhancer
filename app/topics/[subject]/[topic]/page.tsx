import { getAuthUser } from "@/lib/auth";
import { hasTopicPool } from "@/lib/pools/remaining";
import { getTestBySlug } from "@/lib/tests";
import { getLearningPath } from "@/lib/paths/data";
import { canAccessTopic } from "@/lib/paths/access";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getTopicBySlug } from "@/lib/topics/data";
import { getLessonBySlug } from "@/lib/lessons";
import LessonRenderer from "@/components/lesson-renderer";
import type { Subject } from "@/lib/topics/data";
import { getSubjectMeta, SUBJECTS } from "@/lib/subjects";
import type { PathId } from "@/lib/paths/data";
import { NotCoveredNotice } from "@/components/not-covered-notice";
import { pathIncludesTopic } from "@/lib/pools/path-topics";

interface Props {
  params: Promise<{ subject: string; topic: string }>;
  searchParams: Promise<{ path?: string }>;
}

export default async function TopicLessonPage({ params, searchParams }: Props) {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const { subject, topic: topicSlug } = await params;
  // The learning path the student opened this topic from (shared topics appear in several).
  const requested = (await searchParams).path;
  const pathId = requested && pathIncludesTopic(requested, subject, topicSlug) ? requested : undefined;
  const pathQuery = pathId ? `?path=${pathId}` : "";

  const topic = getTopicBySlug(subject as Subject, topicSlug);
  const lesson = getLessonBySlug(subject, topicSlug);

  // Hidden when every learning path that lists this topic is hidden for the student.
  if (!topic || !getSubjectMeta(subject) || !lesson || !(await canAccessTopic(user.id, subject, topicSlug))) notFound();
  // Topics without a question pool or fixed test yet (e.g. a new custom course) show no test button.
  const hasTest = Boolean(getTestBySlug(subject, topicSlug)) || (await hasTopicPool(user.id, subject, topicSlug));

  const meta = getSubjectMeta(subject)!;
  const subjectLabel = meta.label;
  const subjectColor = meta.text;
  const subjectBg = meta.badge;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-ink-muted mb-8">
        <Link href={meta.sectionHref} className="hover:text-ink transition-colors">{meta.sectionLabel}</Link>
        <span>/</span>
        <span className={subjectColor}>{subjectLabel}</span>
        <span>/</span>
        <span className="text-ink-muted">{topic.title}</span>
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
        <h1 className="text-3xl font-bold text-ink mb-3">{topic.title}</h1>
        {topic.expects ? (
          <div className="rounded-card border border-line bg-panel px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
              {getLearningPath(subject)?.custom ? "What you'll learn" : "What GQ expects"}
            </p>
            <p className="text-ink text-sm leading-relaxed">{topic.expects}</p>
          </div>
        ) : (
          <p className="text-ink-muted text-sm leading-relaxed">{topic.description}</p>
        )}
      </div>

      {topic.notCovered && <NotCoveredNotice />}

      {/* Lesson content */}
      <div className="mb-14">
        <LessonRenderer lesson={lesson} />
      </div>

      {/* Bottom nav */}
      <div className="border-t border-line pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href={pathId ? `/learning-paths?path=${pathId}` : meta.sectionHref}
          className="text-sm text-ink-muted hover:text-ink transition-colors"
        >
          ← Back to {pathId ? SUBJECTS[pathId as PathId].label : meta.sectionLabel}
        </Link>
        <div className="flex items-center gap-3">
          {hasTest ? (
          <Link
            href={`/topics/${subject}/${topicSlug}/test${pathQuery}`}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-tag text-sm font-[550] bg-primary hover:bg-primary-hover text-on-solid transition-colors"
          >
            Take topic test →
          </Link>
          ) : (
            <span className="text-sm text-ink-muted">Topic test coming soon</span>
          )}
        </div>
      </div>
    </div>
  );
}
