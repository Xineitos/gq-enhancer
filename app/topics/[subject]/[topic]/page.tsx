import { getAuthUser } from "@/lib/auth";
import { hasTopicPool } from "@/lib/pools/remaining";
import { getTestBySlug } from "@/lib/tests";
import { getLearningPath } from "@/lib/paths/data";
import { canAccessTopicOrCustom, customPathForTopic } from "@/lib/custom-master-paths";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getTopicBySlug } from "@/lib/topics/data";
import { getLessonBySlug } from "@/lib/lessons";
import { lessonSteps } from "@/components/lesson-renderer";
import LessonSteps from "@/components/lesson-steps";
import { LESSON_EXTRAS } from "@/lib/lessons/extras";
import type { Subject } from "@/lib/topics/data";
import { getSubjectMeta, SUBJECTS } from "@/lib/subjects";
import type { PathId } from "@/lib/paths/data";
import { NotCoveredNotice } from "@/components/not-covered-notice";
import { pathIncludesTopic, pathTopicTitle } from "@/lib/pools/path-topics";
import { createClient } from "@/lib/supabase/server";
import { reviewByDomain } from "@/lib/pools/review";

interface Props {
  params: Promise<{ subject: string; topic: string }>;
  /** path = learning path it was opened from; cp = custom master path it was opened from */
  searchParams: Promise<{ path?: string; cp?: string }>;
}

export default async function TopicLessonPage({ params, searchParams }: Props) {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const { subject, topic: topicSlug } = await params;
  // The learning path the student opened this topic from (shared topics appear in several).
  const { path: requested, cp } = await searchParams;
  const pathId = requested && pathIncludesTopic(requested, subject, topicSlug) ? requested : undefined;
  // Opened from a custom master path: keep the student inside it (links and breadcrumbs go back to it).
  const custom = await customPathForTopic(user.id, cp, subject, topicSlug);
  const pathQuery = [pathId && `path=${pathId}`, custom && `cp=${custom.id}`].filter(Boolean).join("&");
  const query = pathQuery ? `?${pathQuery}` : "";

  const topic = getTopicBySlug(subject as Subject, topicSlug);
  const lesson = getLessonBySlug(subject, topicSlug);

  // Hidden when every learning path that lists this topic is hidden for the student.
  if (!topic || !getSubjectMeta(subject) || !lesson || !(await canAccessTopicOrCustom(user.id, subject, topicSlug))) notFound();
  // Topics without a question pool or fixed test yet (e.g. a new custom course) show no test button.
  const hasTest = Boolean(getTestBySlug(subject, topicSlug)) || (await hasTopicPool(user.id, subject, topicSlug));

  const meta = getSubjectMeta(subject)!;
  const subjectLabel = meta.label;
  const subjectColor = meta.text;

  // A topic shared between paths is shown under the name the student's path gives it.
  const title = (pathId && pathTopicTitle(pathId, subject, topicSlug)) || topic.title;

  // Opened from a learning path: was this topic missed in that path's latest master test?
  let missedIn: string | undefined;
  if (pathId) {
    const supabase = await createClient();
    const [{ data: masters }, { data: topics }] = await Promise.all([
      supabase.from("master_test_results").select("test_key, created_at, missed_topics, topic_scores").eq("user_id", user.id).like("test_key", `${pathId}:%`),
      supabase.from("topic_test_results").select("subject, topic_slug, score, total, created_at").eq("user_id", user.id).eq("subject", subject).eq("topic_slug", topicSlug),
    ]);
    const hit = [...reviewByDomain(pathId, masters ?? [], topics ?? []).values()].find((r) =>
      r.topics.some((t) => t.subject === subject && t.slug === topicSlug)
    );
    missedIn = hit ? `${hit.spec.domain.name} Master` : undefined;
  }

  // Side panels (takeaways + quick check) — only lessons that have them; a trial on one lesson for now.
  const extras = LESSON_EXTRAS[`${subject}/${topicSlug}`];

  return (
    <div className={`${extras ? "max-w-6xl xl:max-w-[1760px]" : "max-w-6xl"} mx-auto px-4 sm:px-6 lg:px-8 py-10`}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-ink-muted mb-8">
        <Link href={custom ? `/learning-paths?custom=${custom.id}&tab=topics` : meta.sectionHref} className="hover:text-ink transition-colors">{meta.sectionLabel}</Link>
        <span>/</span>
        <span className={custom ? "text-ink" : subjectColor}>{custom ? custom.name : subjectLabel}</span>
        <span>/</span>
        <span className="text-ink-muted">{title}</span>
      </div>

      {/* Lesson, one section at a time, ending in the topic test */}
      <LessonSteps
        storageKey={`${subject}/${topicSlug}`}
        extras={extras}
        header={
          <>
            <h1 className="text-2xl font-semibold tracking-tight text-ink mb-3">{title}</h1>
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
            <div className="mt-6 empty:hidden">
            {missedIn && (
              <div className="mb-8 flex items-start gap-3 rounded-card border border-danger/25 bg-danger-tint px-4 py-3">
                <span className="mt-1.5 w-2 h-2 shrink-0 rounded-full bg-danger" aria-hidden />
                <p className="text-sm text-ink">
                  You missed this topic in your last <span className="font-semibold">{missedIn}</span> test. Review the lesson, then score 100% on
                  the topic test to clear it.
                </p>
              </div>
            )}

            {topic.notCovered && <NotCoveredNotice />}
            </div>
          </>
        }
        steps={lessonSteps(lesson)}
        testHref={hasTest ? `/topics/${subject}/${topicSlug}/test${query}` : undefined}
        backHref={custom ? `/learning-paths?custom=${custom.id}&tab=topics` : pathId ? `/learning-paths?path=${pathId}` : meta.sectionHref}
        backLabel={`← Back to ${custom ? custom.name : pathId ? SUBJECTS[pathId as PathId].label : meta.sectionLabel}`}
      />
    </div>
  );
}
