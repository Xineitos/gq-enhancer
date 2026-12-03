import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getTopicBySlug } from "@/lib/topics/data";
import { getPracticeBySlug } from "@/lib/practice";
import PracticeQuiz from "@/components/practice-quiz";
import type { Subject } from "@/lib/topics/data";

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

  if (!topic || !practiceSet) notFound();

  const isJS = subject === "javascript";
  const subjectLabel = isJS ? "JavaScript" : "React";
  const subjectColor = isJS ? "text-yellow-400" : "text-cyan-400";
  const subjectBg = isJS ? "bg-yellow-400/10 border-yellow-400/20" : "bg-cyan-400/10 border-cyan-400/20";

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
        <Link href="/topics" className="hover:text-gray-300 transition-colors">Topics</Link>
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
        <div className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${subjectBg} ${subjectColor}`}>
          {subjectLabel}
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">{topic.title}</h1>
        <p className="text-gray-400 text-sm mb-1">Practice Questions</p>
        <p className="text-gray-500 text-xs">
          {practiceSet.questions.length} questions · Select an answer to see feedback · No time limit
        </p>
      </div>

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
