import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { learningPaths } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";
import Collapsible from "@/components/collapsible";
import { type PoolQuestionView } from "@/components/admin/pool-question-card";
import StudentPoolEditor from "@/components/admin/student-pool-editor";

// Admin → Users → student → Question Pool tab.
// Shows the topic pools with the questions this student has already taken greyed out.
// (Right/wrong isn't shown here — the topic test history already covers that.)

interface HistoryRow {
  question_id: string;
  subject: string;
  topic_slug: string;
  submitted_at: string;
}

export default async function StudentPool({
  userId,
  subject,
  topic,
}: {
  userId: string;
  subject?: string;
  topic?: string;
}) {
  const admin = createAdminClient();

  const [poolRes, historyRes] = await Promise.all([
    fetchAll<{ subject: string; topic_slug: string }>((from, to) =>
      admin.from("pool_questions").select("subject, topic_slug").eq("kind", "topic").eq("status", "active").order("id").range(from, to)
    ),
    fetchAll<{ question_id: string; subject: string; topic_slug: string; submitted_at: string }>((from, to) =>
      admin.from("user_question_history").select("question_id, subject, topic_slug, submitted_at").eq("user_id", userId).order("question_id").range(from, to)
    ),
  ]);

  if (poolRes.error || historyRes.error) {
    return (
      <p className="text-sm text-red-400">
        Couldn&apos;t load the question pools: {poolRes.error?.message ?? historyRes.error?.message}
      </p>
    );
  }

  const poolCounts = new Map<string, number>();
  for (const r of poolRes.data ?? []) {
    const key = `${r.subject}/${r.topic_slug}`;
    poolCounts.set(key, (poolCounts.get(key) ?? 0) + 1);
  }
  const history = (historyRes.data ?? []) as HistoryRow[];
  const takenByTopic = new Map<string, number>();
  for (const h of history) {
    const key = `${h.subject}/${h.topic_slug}`;
    takenByTopic.set(key, (takenByTopic.get(key) ?? 0) + 1);
  }
  const takenAt = new Map(history.map((h) => [h.question_id, h.submitted_at]));

  // Only topics that actually have a pool.
  const paths = learningPaths
    .map((p) => ({ path: p, topics: p.topics.filter((t) => !t.link && (poolCounts.get(`${p.id}/${t.slug}`) ?? 0) > 0) }))
    .filter((p) => p.topics.length > 0);

  if (paths.length === 0) {
    return <p className="text-sm text-gray-500">No topic pools exist yet.</p>;
  }

  let questions: PoolQuestionView[] = [];
  let overrides: { question_id: string; mode: "block" | "extra" }[] = [];
  if (subject && topic) {
    const [qRes, oRes] = await Promise.all([
      admin
        .from("pool_questions")
        .select("id, question, code, options, correct, explanation, section, status")
        .eq("kind", "topic")
        .eq("subject", subject)
        .eq("topic_slug", topic)
        .neq("status", "retired")
        .order("id"),
      admin.from("user_question_overrides").select("question_id, mode").eq("user_id", userId),
    ]);
    questions = (qRes.data ?? []) as PoolQuestionView[];
    overrides = (oRes.data ?? []) as typeof overrides;
  }
  const activeQuestions = questions.filter((q) => q.status === "active");
  const takenCount = activeQuestions.filter((q) => takenAt.has(q.id)).length;
  const base = `/admin/users/${userId}?tab=pool`;

  return (
    <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-6 lg:items-start">
      {/* Navigator */}
      <nav className="space-y-2 mb-6 lg:mb-0 lg:sticky lg:top-24">
        {paths.map(({ path, topics }) => (
          <Collapsible
            key={path.id}
            defaultOpen={subject === path.id || paths.length === 1}
            headerClassName="px-2 py-2 rounded-lg hover:bg-gray-800/40"
            title={<span className={`text-sm font-semibold ${SUBJECTS[path.id].text}`}>{path.label}</span>}
          >
            <div className="pl-6 pr-1 pb-2 space-y-0.5">
              {topics.map((t) => {
                const key = `${path.id}/${t.slug}`;
                const active = subject === path.id && topic === t.slug;
                return (
                  <Link
                    key={t.slug}
                    href={`${base}&subject=${path.id}&topic=${t.slug}`}
                    className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition-colors outline-none focus-visible:ring-1 focus-visible:ring-orange-400/50 ${
                      active ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800/40"
                    }`}
                  >
                    <span className="truncate">{t.title}</span>
                    <span className="text-[11px] text-gray-500 shrink-0">
                      {takenByTopic.get(key) ?? 0}/{poolCounts.get(key)} taken
                    </span>
                  </Link>
                );
              })}
            </div>
          </Collapsible>
        ))}
      </nav>

      {/* Selected topic */}
      <section>
        {!subject || !topic ? (
          <div className="rounded-2xl border border-white/10 bg-gray-800/25 p-6 text-center">
            <p className="text-white font-semibold">Pick a topic</p>
            <p className="text-sm text-gray-400 mt-1">Questions this student has already taken are greyed out.</p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <p className={`text-xs font-semibold uppercase tracking-wider ${SUBJECTS[subject as keyof typeof SUBJECTS]?.text ?? "text-gray-400"}`}>
                {SUBJECTS[subject as keyof typeof SUBJECTS]?.label ?? subject}
              </p>
              <h3 className="text-xl font-bold text-white">{getTopicBySlug(subject as never, topic)?.title ?? topic}</h3>
              <p className="text-sm text-gray-400 mt-1">
                {takenCount} of {activeQuestions.length} pool questions taken
              </p>
            </div>
            <StudentPoolEditor
              userId={userId}
              subject={subject}
              topic={topic}
              questions={questions}
              taken={Object.fromEntries(questions.filter((q) => takenAt.has(q.id)).map((q) => [q.id, takenAt.get(q.id)!]))}
              blocked={overrides.filter((o) => o.mode === "block").map((o) => o.question_id)}
              extras={overrides.filter((o) => o.mode === "extra").map((o) => o.question_id)}
            />
          </>
        )}
      </section>
    </div>
  );
}
