import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { jsTopics, reactTopics, getTopicBySlug, type Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: topicResults }, { data: masterResults }] = await Promise.all([
    supabase
      .from("topic_test_results")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(6),
    supabase
      .from("master_test_results")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(3),
  ]);

  const firstName =
    user.user_metadata?.full_name?.split(" ")[0] ||
    user.email?.split("@")[0] ||
    "there";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white">
          Welcome back, {firstName}
        </h1>
        <p className="text-gray-400 mt-1 text-sm">Pick up where you left off.</p>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <Link
          href="/learning-paths"
          className="bg-indigo-600/10 border border-indigo-500/20 hover:border-indigo-500/40 rounded-2xl p-6 transition-all group"
        >
          <div className="text-2xl mb-3">📚</div>
          <h3 className="text-white font-semibold mb-1 text-sm">Study Topics</h3>
          <p className="text-gray-400 text-xs">Lessons & topic tests</p>
        </Link>
        <Link
          href="/test/javascript"
          className="bg-yellow-500/10 border border-yellow-500/20 hover:border-yellow-500/40 rounded-2xl p-6 transition-all"
        >
          <div className="text-2xl mb-3">⚡</div>
          <h3 className="text-white font-semibold mb-1 text-sm">JavaScript Master Test</h3>
          <p className="text-gray-400 text-xs">All JS topics combined</p>
        </Link>
        <Link
          href="/test/react"
          className="bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-500/40 rounded-2xl p-6 transition-all"
        >
          <div className="text-2xl mb-3">⚛️</div>
          <h3 className="text-white font-semibold mb-1 text-sm">React Master Test</h3>
          <p className="text-gray-400 text-xs">All React topics combined</p>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Topics overview */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-5 text-sm">Topics</h2>
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-yellow-400 uppercase tracking-wider">JavaScript</span>
                <span className="text-xs text-gray-500">{jsTopics.length} topics</span>
              </div>
              <div className="grid grid-cols-2 gap-y-1.5">
                {jsTopics.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/topics/javascript/${t.slug}`}
                    className="text-xs text-gray-400 hover:text-indigo-400 transition-colors truncate"
                  >
                    → {t.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-800 pt-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">React</span>
                <span className="text-xs text-gray-500">{reactTopics.length} topics</span>
              </div>
              <div className="grid grid-cols-2 gap-y-1.5">
                {reactTopics.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/topics/react/${t.slug}`}
                    className="text-xs text-gray-400 hover:text-indigo-400 transition-colors truncate"
                  >
                    → {t.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link
            href="/learning-paths"
            className="mt-5 inline-block text-indigo-400 text-xs hover:text-indigo-300 transition-colors"
          >
            View learning paths →
          </Link>
        </div>

        {/* Recent results */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-5 text-sm">Recent Test Results</h2>
          {!topicResults?.length && !masterResults?.length ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-gray-500 text-sm mb-4">No tests taken yet.</p>
              <Link href="/learning-paths" className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors">
                Start with a topic →
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {masterResults?.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between py-2.5 border-b border-gray-800"
                >
                  <div>
                    <p className="text-sm text-white capitalize">
                      {r.subject === "combined" ? "Full GQ Master Test" : `${getSubjectMeta(r.subject)?.label ?? r.subject} Master Test`}
                    </p>
                    <p className="text-xs text-indigo-400">Master Test</p>
                  </div>
                  <span
                    className={`text-sm font-bold ${
                      r.score / r.total >= 0.7 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {Math.round((r.score / r.total) * 100)}%
                  </span>
                </div>
              ))}
              {topicResults?.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between py-2.5 border-b border-gray-800 last:border-0"
                >
                  <div>
                    <p className="text-sm text-white">{getTopicBySlug(r.subject as Subject, r.topic_slug)?.title ?? r.topic_slug.replace(/-/g, " ")}</p>
                    <p className={`text-xs ${getSubjectMeta(r.subject)?.text ?? "text-gray-400"}`}>
                      {getSubjectMeta(r.subject)?.label ?? r.subject}
                    </p>
                  </div>
                  <span
                    className={`text-sm font-bold ${
                      r.score / r.total >= 0.7 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {Math.round((r.score / r.total) * 100)}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
