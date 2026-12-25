import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { learningPaths } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { masterSpecsForPath } from "@/lib/pools/master";
import { getStudents } from "@/lib/admin/overview";
import PoolQuestionCard from "@/components/admin/pool-question-card";

export const metadata: Metadata = { title: "Question · Admin" };


// Admin → one question: the question as students see it, and how they've answered it.

type Row = {
  id: string;
  kind: "topic" | "master";
  subject: string;
  topic_slug: string;
  path_id: string | null;
  question: string;
  code: string | null;
  options: string[];
  correct: number;
  explanation: string;
  section: string | null;
  status: "draft" | "active" | "retired";
};
type Answer = { user_id: string; created_at: string; question_responses: { question_id?: string; options?: string[]; chosen: number; correct: number }[] | null };

/** The student's pick as an index into the question's own option order (null if it can't be matched). */
function pickOnPage(options: string[], x: { options?: string[]; chosen: number }): number | null {
  if (x.chosen < 0) return null; // no answer given
  const text = x.options?.[x.chosen];
  if (text == null) return null;
  const i = options.indexOf(text);
  return i >= 0 ? i : null;
}

function ago(iso: string) {
  const d = Math.round((Date.now() - Date.parse(iso)) / 86_400_000);
  return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`;
}

export default async function QuestionPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const db = createAdminClient();
  const { data: q } = await db
    .from("pool_questions")
    .select("id, kind, subject, topic_slug, path_id, question, code, options, correct, explanation, section, status")
    .eq("id", id)
    .maybeSingle<Row>();
  if (!q) notFound();

  // Every test that asked this question (answers are stored on the result row).
  const has = JSON.stringify([{ question_id: id }]);
  const [topicRes, masterRes, students] = await Promise.all([
    fetchAll<Answer>((from, to) => db.from("topic_test_results").select("user_id, created_at, question_responses").contains("question_responses", has).order("id").range(from, to)),
    fetchAll<Answer>((from, to) => db.from("master_test_results").select("user_id, created_at, question_responses").contains("question_responses", has).order("id").range(from, to)),
    getStudents(),
  ]);
  const names = new Map(students.map((s) => [s.id, s.name]));
  const answers = [...topicRes.data, ...masterRes.data]
    .flatMap((r) =>
      (r.question_responses ?? [])
        .filter((x) => x.question_id === id)
        // Options are shuffled per test, so the pick is matched to this page's options by its text.
        .map((x) => ({ user: r.user_id, at: r.created_at, chosen: pickOnPage(q.options, x), right: x.chosen === x.correct }))
    )
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const wrong = answers.filter((a) => !a.right).length;
  const picks = q.options.map((_, i) => answers.filter((a) => a.chosen === i).length);

  // Where it lives, and the link back to its pool.
  const path = learningPaths.find((p) => p.id === (q.path_id ?? q.subject));
  const topicTitle = getTopicBySlug(q.subject as never, q.topic_slug)?.title ?? q.topic_slug;
  let poolHref = `/admin/question-bank?subject=${q.subject}&topic=${q.topic_slug}`;
  let where = topicTitle;
  if (q.kind === "master" && path) {
    const spec = masterSpecsForPath(path.id).find((s) => s.topics.some((t) => t.subject === q.subject && t.slug === q.topic_slug));
    if (spec) poolHref = `/admin/question-bank?subject=${path.id}&master=${spec.domainSlug}&mt=${q.topic_slug}`;
    where = `${path.label} · ${spec ? `${spec.domain.name} master test` : "master test"} · ${topicTitle}`;
  }

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <Link href="/admin/question-bank" className="inline-flex items-center gap-1.5 mb-5 text-[13px] text-ink-muted hover:text-ink transition-colors">
        <span aria-hidden>←</span> Question bank
      </Link>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow mb-2">{q.kind === "master" ? "Master test question" : "Topic test question"}</p>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-ink [overflow-wrap:anywhere]">{where}</h1>
          <p className="text-sm text-ink-muted mt-1 capitalize">{q.status}{q.section ? ` · ${q.section}` : ""}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={poolHref} className="inline-flex items-center h-10 px-4 rounded-control border border-line bg-panel text-sm font-medium text-ink hover:bg-subtle transition-colors">
            Open its pool
          </Link>
          {q.kind === "topic" && (
            <Link
              href={`/admin/question-bank/edit?subject=${q.subject}&topic=${q.topic_slug}`}
              className="inline-flex items-center h-10 px-4 rounded-control bg-primary hover:bg-primary-hover text-on-solid text-sm font-semibold transition-colors"
            >
              Edit pool
            </Link>
          )}
        </div>
      </div>

      <div className="grid gap-4 grid-cols-1 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
        <PoolQuestionCard q={q} />

        <div className="min-w-0 space-y-4">
          <section className="rounded-card border border-line bg-panel p-4 sm:p-6">
            <h2 className="text-[15px] font-semibold text-ink">How students answered</h2>
            {answers.length ? (
              <>
                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    [answers.length, "times asked"],
                    [`${Math.round((wrong / answers.length) * 100)}%`, "got it wrong"],
                    [new Set(answers.map((a) => a.user)).size, "students"],
                  ].map(([v, l]) => (
                    <div key={l as string} className="min-w-0 rounded-zone border border-line bg-subtle px-2.5 sm:px-3 py-2.5">
                      <p className="text-[18px] sm:text-[20px] font-bold tabular-nums text-ink">{v}</p>
                      <p className="text-[12px] text-ink-muted">{l}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-5 space-y-3">
                  {q.options.map((opt, i) => {
                    const pct = Math.round((picks[i] / answers.length) * 100);
                    const right = i === q.correct;
                    return (
                      <li key={i}>
                        <div className="flex justify-between gap-3 mb-1.5 text-[13px]">
                          <span className={`min-w-0 [overflow-wrap:anywhere] sm:truncate ${right ? "text-success font-medium" : "text-ink"}`} title={opt}>
                            {String.fromCharCode(65 + i)}. {opt}
                            {right && " ✓"}
                          </span>
                          <span className="shrink-0 tabular-nums text-ink-muted">{picks[i]} · {pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-tint overflow-hidden">
                          <div className={`h-full rounded-full ${right ? "bg-success" : "bg-danger"}`} style={{ width: `${pct}%` }} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 text-[12px] text-ink-soft">The most-picked wrong answer shows what students mix it up with.</p>
              </>
            ) : (
              <p className="mt-3 text-sm text-ink-muted">No student has answered this question yet.</p>
            )}
          </section>

          {answers.length > 0 && (
            <section className="rounded-card border border-line bg-panel p-4 sm:p-6">
              <h2 className="text-[15px] font-semibold text-ink">Latest answers</h2>
              <ul className="mt-3 divide-y divide-line">
                {answers.slice(0, 12).map((a, i) => (
                  <li key={i}>
                    {/* Phones: the name gets its own line, with the pick, result and date under it. */}
                    <Link href={`/admin/users/${a.user}`} className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-3 py-2.5 -mx-2 px-2 rounded-control hover:bg-subtle transition-colors">
                      <span className="min-w-0 w-full sm:w-auto sm:flex-1 text-[13.5px] text-ink [overflow-wrap:anywhere] sm:truncate">{names.get(a.user) ?? "Admin"}</span>
                      <span className="flex items-center gap-3 sm:contents">
                        <span className="text-[12.5px] text-ink-muted">{a.chosen == null ? (a.right ? "" : "no answer") : `picked ${String.fromCharCode(65 + a.chosen)}`}</span>
                        <span className={`h-6 px-2.5 rounded-full text-[12px] font-semibold inline-flex items-center ${a.right ? "bg-success-tint text-success" : "bg-danger-tint text-danger"}`}>
                          {a.right ? "Right" : "Wrong"}
                        </span>
                        <span className="sm:w-[80px] sm:text-right text-[12px] text-ink-soft">{ago(a.at)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
