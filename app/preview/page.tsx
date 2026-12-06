import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { previewTopics } from "@/lib/topics/preview";
import { previewSubjects, type SubjectMeta } from "@/lib/subjects";
import type { Topic } from "@/lib/topics/data";

interface Props {
  searchParams: Promise<{ subject?: string | string[] }>;
}

function TopicCard({ topic, meta }: { topic: Topic; meta: SubjectMeta }) {
  return (
    <Link
      href={`/topics/${topic.subject}/${topic.slug}`}
      className="bg-gray-900 border border-gray-800 hover:border-gray-600 rounded-xl p-5 transition-all group"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-white font-semibold text-sm group-hover:text-indigo-400 transition-colors">
          {topic.title}
        </h3>
        <span className="text-gray-600 group-hover:text-gray-400 transition-colors text-xs">→</span>
      </div>
      <p className="text-gray-400 text-xs leading-relaxed">{topic.description}</p>
      <div className="mt-3 flex items-center gap-3 text-xs text-gray-500">
        <span>Lesson</span>
        <span>·</span>
        <span>Practice</span>
        <span>·</span>
        <span>Test</span>
        <span className={`ml-auto ${meta.text} opacity-70`}>Skeleton</span>
      </div>
    </Link>
  );
}

export default async function PreviewPage({ searchParams }: Props) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const requested = (await searchParams).subject;
  const active =
    previewSubjects.find((s) => s.id === requested) ?? previewSubjects[0];

  const topics = previewTopics.filter((t) => t.subject === active.id);
  const areas = topics.reduce<string[]>(
    (acc, t) => (t.area && !acc.includes(t.area) ? [...acc, t.area] : acc),
    []
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-white">Preview</h1>
          <span className="text-xs font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
            Under review
          </span>
        </div>
        <p className="text-gray-400 mt-1 text-sm">
          New tracks being verified before they move to the main Topics page. Same format: lesson, practice questions, and a scored test.
        </p>
      </div>

      {/* Subject tabs */}
      <div className="flex gap-2 border-b border-gray-800 mb-8 overflow-x-auto">
        {previewSubjects.map((s) => {
          const count = previewTopics.filter((t) => t.subject === s.id).length;
          const isActive = s.id === active.id;
          return (
            <Link
              key={s.id}
              href={`/preview?subject=${s.id}`}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px whitespace-nowrap transition-colors ${
                isActive
                  ? `border-indigo-400 text-white`
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              {s.label}
              <span className={`text-xs font-semibold ${s.text} ${s.pill} px-2 py-0.5 rounded-full`}>
                {count}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Skeleton notice */}
      <div className="mb-8 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs text-amber-200/80">
        Skeleton only — topic list is from the GQ taxonomy; lessons, practice and tests are placeholders.
      </div>

      {/* Topics grouped by GQ learning area */}
      {areas.map((area) => {
        const list = topics.filter((t) => t.area === area);
        return (
          <div key={area} className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-lg font-semibold text-white">{area}</h2>
              <span className={`text-xs font-semibold ${active.text} ${active.pill} px-2.5 py-0.5 rounded-full`}>
                {list.length} topics
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {list.map((t) => (
                <TopicCard key={t.slug} topic={t} meta={active} />
              ))}
            </div>
          </div>
        );
      })}

      {/* Master test placeholder */}
      <div className="bg-gray-900 border border-dashed border-gray-700 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-white font-semibold mb-1">{active.label} Master Test</h3>
          <p className="text-gray-400 text-sm">
            Coming once topics are verified — at least 2 questions from every topic, linked back to topics to review.
          </p>
        </div>
        <span className="shrink-0 bg-gray-800 text-gray-500 font-semibold px-5 py-2.5 rounded-xl text-sm cursor-not-allowed">
          Not available yet
        </span>
      </div>
    </div>
  );
}
