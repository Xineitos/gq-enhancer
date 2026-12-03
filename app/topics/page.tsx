import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { jsTopics, reactTopics } from "@/lib/topics/data";
import type { Topic } from "@/lib/topics/data";

function TopicCard({ topic }: { topic: Topic }) {
  const isJS = topic.subject === "javascript";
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
      </div>
    </Link>
  );
}

export default async function TopicsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white">Topics</h1>
        <p className="text-gray-400 mt-1 text-sm">
          Each topic has a lesson, practice questions, and a scored test.
        </p>
      </div>

      {/* JavaScript */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-white">JavaScript</h2>
            <span className="text-xs font-semibold text-yellow-400 bg-yellow-400/10 px-2.5 py-0.5 rounded-full">
              {jsTopics.length} topics
            </span>
          </div>
          <Link
            href="/test/javascript"
            className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            JS Master Test →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {jsTopics.map((t) => (
            <TopicCard key={t.slug} topic={t} />
          ))}
        </div>
      </div>

      {/* React */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-white">React</h2>
            <span className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-2.5 py-0.5 rounded-full">
              {reactTopics.length} topics
            </span>
          </div>
          <Link
            href="/test/react"
            className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            React Master Test →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {reactTopics.map((t) => (
            <TopicCard key={t.slug} topic={t} />
          ))}
        </div>
      </div>

      {/* Master test CTA */}
      <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-white font-semibold mb-1">Ready for the full GQ?</h3>
          <p className="text-gray-400 text-sm">Take the combined master test across all JS and React topics.</p>
        </div>
        <Link
          href="/test/master"
          className="shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
        >
          Combined Master Test
        </Link>
      </div>
    </div>
  );
}
