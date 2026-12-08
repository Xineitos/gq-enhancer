import { createClient } from "@/lib/supabase/server";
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
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { subject, topic: topicSlug } = await params;
  // The learning path the student opened this topic from (shared topics appear in several).
  const requested = (await searchParams).path;
  const pathId = requested && pathIncludesTopic(requested, subject, topicSlug) ? requested : undefined;
  const pathQuery = pathId ? `?path=${pathId}` : "";

  const topic = getTopicBySlug(subject as Subject, topicSlug);
  const lesson = getLessonBySlug(subject, topicSlug);

  if (!topic || !getSubjectMeta(subject) || !lesson) notFound();

  const meta = getSubjectMeta(subject)!;
  const subjectLabel = meta.label;
  const subjectColor = meta.text;
  const subjectBg = meta.badge;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
        <Link href={meta.sectionHref} className="hover:text-gray-300 transition-colors">{meta.sectionLabel}</Link>
        <span>/</span>
        <span className={subjectColor}>{subjectLabel}</span>
        <span>/</span>
        <span className="text-gray-400">{topic.title}</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold ${subjectBg} ${subjectColor}`}>
            {subjectLabel}
          </div>
          {meta.learningPath && (
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-xs font-semibold">
              GQ Learning Path
            </div>
          )}
        </div>
        <h1 className="text-3xl font-bold text-white mb-3">{topic.title}</h1>
        {topic.expects ? (
          <div className="rounded-xl border border-gray-800 bg-gray-900 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">What GQ expects</p>
            <p className="text-gray-300 text-sm leading-relaxed">{topic.expects}</p>
          </div>
        ) : (
          <p className="text-gray-400 text-sm leading-relaxed">{topic.description}</p>
        )}
      </div>

      {topic.notCovered && <NotCoveredNotice />}

      {/* Lesson content */}
      <div className="mb-14">
        <LessonRenderer lesson={lesson} />
      </div>

      {/* Bottom nav */}
      <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href={pathId ? `/learning-paths?path=${pathId}` : meta.sectionHref}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          ← Back to {pathId ? SUBJECTS[pathId as PathId].label : meta.sectionLabel}
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href={`/topics/${subject}/${topicSlug}/test${pathQuery}`}
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            Take Topic Test →
          </Link>
        </div>
      </div>
    </div>
  );
}
