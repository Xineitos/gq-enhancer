import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getTopicBySlug } from "@/lib/topics/data";
import { getPracticeBySlug } from "@/lib/practice";
import PracticeQuiz from "@/components/practice-quiz";
import type { Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";
import { NotCoveredNotice } from "@/components/not-covered-notice";

interface Props {
  params: Promise<{ subject: string; topic: string }>;
}

export default async function PracticePage({ params }: Props) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { subject, topic: topicSlug } = await params;

  const topic = getTopicBySlug(subject as Subject, topicSlug);
  const practiceSet = getPracticeBySlug(subject, topicSlug);

  if (!topic || !getSubjectMeta(subject) || !practiceSet) notFound();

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
        <Link href={`/topics/${subject}/${topicSlug}`} className="hover:text-gray-300 transition-colors">
          {topic.title}
        </Link>
        <span>/</span>
        <span className="text-gray-400">Practice</span>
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
        <h1 className="text-3xl font-bold text-white mb-2">{topic.title}</h1>
        <p className="text-gray-400 text-sm mb-1">Practice Questions</p>
        <p className="text-gray-500 text-xs">
          {practiceSet.questions.length} questions · Select an answer to see feedback · No time limit
        </p>
      </div>

      {topic.notCovered && <NotCoveredNotice />}

      {/* Quiz */}
      <PracticeQuiz questions={practiceSet.questions} />

      {/* Bottom nav */}
      <div className="border-t border-gray-800 pt-8 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href={`/topics/${subject}/${topicSlug}`}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          ← Back to Lesson
        </Link>
        <Link
          href={`/topics/${subject}/${topicSlug}/test`}
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
        >
          Take Topic Test →
        </Link>
      </div>
    </div>
  );
}
