import { Suspense } from "react";
import PoolNavLink from "@/components/admin/pool-nav-link";
import { PoolPanelSkeleton } from "@/components/admin/pool-skeletons";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { getPoolCounts } from "@/lib/pools/counts";
import { learningPaths } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";
import Collapsible from "@/components/collapsible";
import PoolQuestionCard, { type PoolQuestionView } from "@/components/admin/pool-question-card";
import StudentPoolEditor from "@/components/admin/student-pool-editor";
import { pathTopicGroups, pathsUsingTopic } from "@/lib/pools/path-topics";
import { getMasterSpec, masterSpecsForPath, MASTER_ATTEMPTS, MASTER_TEST_SIZE } from "@/lib/pools/master";

// Admin → Users → student → Question Pool tab.
// Same layout as the Question Bank: every path's topics (own, shared and extras) grouped by domain,
// plus its master tests. Questions this student has already taken are greyed out.
// (Right/wrong isn't shown here — the test history already covers that.)

interface HistoryRow {
  question_id: string;
  subject: string;
  topic_slug: string;
  submitted_at: string;
}

interface MasterQuestion extends PoolQuestionView {
  subject: string;
  topic_slug: string;
}

function shortDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

export default async function StudentPool({
  userId,
  subject,
  topic,
  path: pathParam,
  master,
}: {
  userId: string;
  subject?: string;
  topic?: string;
  path?: string;
  master?: string;
}) {
  const admin = createAdminClient();

  // Everything this tab needs, fetched in parallel.
  const [poolRes, historyRes, topicResultsRes, masterResultsRes] = await Promise.all([
    getPoolCounts(admin),
    fetchAll<HistoryRow>((from, to) =>
      admin.from("user_question_history").select("question_id, subject, topic_slug, submitted_at").eq("user_id", userId).order("question_id").range(from, to)
    ),
    // Completed tests (old fixed tests and pool tests alike) — used to highlight what the student has done.
    fetchAll<{ subject: string; topic_slug: string }>((from, to) =>
      admin.from("topic_test_results").select("subject, topic_slug").eq("user_id", userId).order("id").range(from, to)
    ),
    admin.from("master_test_results").select("test_key").eq("user_id", userId).not("test_key", "is", null),
  ]);

  if (poolRes.error || historyRes.error) {
    return (
      <p className="text-sm text-red-400">
        Couldn&apos;t load the question pools: {poolRes.error?.message ?? historyRes.error?.message}
      </p>
    );
  }

  // Topic pool sizes ("subject/topic") and master pool sizes per path ("path|subject/topic").
  const poolCounts = new Map<string, number>();
  const masterCounts = new Map<string, number>();
  for (const r of poolRes.data) {
    if (r.status !== "active") continue;
    if (r.kind === "master") {
      const key = `${r.path_id}|${r.subject}/${r.topic_slug}`;
      masterCounts.set(key, (masterCounts.get(key) ?? 0) + r.n);
    } else {
      const key = `${r.subject}/${r.topic_slug}`;
      poolCounts.set(key, (poolCounts.get(key) ?? 0) + r.n);
    }
  }
  // History is keyed by subject + topic; master tests use subject = path id, topic = "master:<domain>".
  const takenByKey = new Map<string, number>();
  for (const h of historyRes.data) {
    const key = `${h.subject}/${h.topic_slug}`;
    takenByKey.set(key, (takenByKey.get(key) ?? 0) + 1);
  }
  const takenAt = new Map(historyRes.data.map((h) => [h.question_id, h.submitted_at]));
  const testsDone = new Map<string, number>();
  for (const r of topicResultsRes.data) {
    const key = `${r.subject}/${r.topic_slug}`;
    testsDone.set(key, (testsDone.get(key) ?? 0) + 1);
  }
  const mastersDone = new Map<string, number>();
  for (const r of (masterResultsRes.data ?? []) as { test_key: string }[]) {
    mastersDone.set(r.test_key, (mastersDone.get(r.test_key) ?? 0) + 1);
  }
  const doneTitle = (n: number) => `${n} test${n === 1 ? "" : "s"} completed`;

  const masterPoolSize = (pathId: string, spec: NonNullable<ReturnType<typeof getMasterSpec>>) =>
    spec.topics.reduce((n, t) => n + (masterCounts.get(`${pathId}|${t.subject}/${t.slug}`) ?? 0), 0);

  const base = `/admin/users/${userId}?tab=pool`;
  const link = (params: Record<string, string>) => `${base}&${new URLSearchParams(params).toString()}`;
  const rowClass = (active: boolean) =>
    `flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition-colors outline-none focus-visible:ring-1 focus-visible:ring-orange-400/50 ${
      active ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800/40"
    }`;

  return (
    <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-6 lg:items-start">
      {/* Navigator */}
      <nav className="space-y-2 mb-6 lg:mb-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto pr-1">
        {learningPaths.map((path) => {
          const groups = pathTopicGroups(path);
          const masters = masterSpecsForPath(path.id);
          const isOpen = pathParam ? pathParam === path.id : subject === path.id;
          return (
            <Collapsible
              key={path.id}
              defaultOpen={isOpen}
              headerClassName="px-2 py-2 rounded-lg hover:bg-gray-800/40"
              title={<span className={`text-sm font-semibold ${SUBJECTS[path.id].text}`}>{path.label}</span>}
            >
              <div className="pl-6 pr-1 pb-2 space-y-0.5">
                {groups.map((g) => (
                  <div key={g.domain}>
                    <p className="pt-2 pb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">{g.domain}</p>
                    {g.topics.map((t) => {
                      const key = `${t.subject}/${t.slug}`;
                      const size = poolCounts.get(key) ?? 0;
                      const active = !master && subject === t.subject && topic === t.slug && (!pathParam || pathParam === path.id);
                      const done = testsDone.get(key) ?? 0;
                      return (
                        <PoolNavLink
                          key={key}
                          href={link({ path: path.id, subject: t.subject, topic: t.slug })}
                          className={rowClass(active)}
                          title={done ? doneTitle(done) : undefined}
                        >
                          <span className={`truncate ${done ? "text-green-400 font-medium" : ""}`}>
                            {t.title}
                            {t.subject !== path.id && <span className="ml-1.5 text-[10px] text-gray-600">shared</span>}
                          </span>
                          <span className="text-[11px] text-gray-500 shrink-0">
                            {size === 0 ? "No pool yet" : `${takenByKey.get(key) ?? 0}/${size} taken`}
                          </span>
                        </PoolNavLink>
                      );
                    })}
                  </div>
                ))}
                {masters.length > 0 && (
                  <>
                    <p className="pt-3 pb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">Master tests</p>
                    {masters.map((m) => {
                      const size = masterPoolSize(path.id, m);
                      const taken = takenByKey.get(`${path.id}/${m.sessionTopic}`) ?? 0;
                      const active = subject === path.id && master === m.domainSlug;
                      const done = mastersDone.get(m.key) ?? 0;
                      return (
                        <PoolNavLink
                          key={m.domainSlug}
                          href={link({ path: path.id, subject: path.id, master: m.domainSlug })}
                          className={rowClass(active)}
                          title={done ? doneTitle(done) : undefined}
                        >
                          <span className={`truncate ${done ? "text-green-400 font-medium" : ""}`}>{m.domain.name}</span>
                          <span className="text-[11px] text-gray-500 shrink-0">
                            {size === 0 ? "No pool yet" : `${taken}/${size} taken`}
                          </span>
                        </PoolNavLink>
                      );
                    })}
                  </>
                )}
              </div>
            </Collapsible>
          );
        })}
      </nav>

      {/* Selected topic or master test */}
      <section>
        <Suspense key={JSON.stringify({ subject, topic, master, pathParam })} fallback={<PoolPanelSkeleton />}>
          <StudentPanel
            userId={userId}
            subject={subject}
            topic={topic}
            master={master}
            takenAt={takenAt}
            testsDone={testsDone}
            doneTitle={doneTitle}
          />
        </Suspense>
      </section>
    </div>
  );
}

/** Right-hand panel: the selected topic (editable) or master test (view-only) for this student.
 *  Rendered in a keyed Suspense so a click shows a placeholder at once and the questions fade in. */
async function StudentPanel({
  userId,
  subject,
  topic,
  master,
  takenAt,
  testsDone,
  doneTitle,
}: {
  userId: string;
  subject?: string;
  topic?: string;
  master?: string;
  takenAt: Map<string, string>;
  testsDone: Map<string, number>;
  doneTitle: (n: number) => string;
}) {
  const admin = createAdminClient();
  const spec = subject && master ? getMasterSpec(subject, master) : null;
  const showTopic = !!(subject && topic && !master);
  const [qRes, oRes, mRes] = await Promise.all([
    showTopic
      ? admin
          .from("pool_questions")
          .select("id, question, code, options, correct, explanation, section, status")
          .eq("kind", "topic")
          .eq("subject", subject!)
          .eq("topic_slug", topic!)
          .neq("status", "retired")
          .order("id")
      : null,
    showTopic ? admin.from("user_question_overrides").select("question_id, mode").eq("user_id", userId) : null,
    spec
      ? admin
          .from("pool_questions")
          .select("id, subject, topic_slug, question, code, options, correct, explanation, section, status")
          .eq("kind", "master")
          .eq("path_id", spec.path.id)
          .eq("status", "active")
          .in("topic_slug", spec.topics.map((t) => t.slug))
          .order("id")
      : null,
  ]);

  // Selected topic
  const questions = (qRes?.data ?? []) as PoolQuestionView[];
  const overrides = (oRes?.data ?? []) as { question_id: string; mode: "block" | "extra" }[];
  const activeQuestions = questions.filter((q) => q.status === "active");
  const takenCount = activeQuestions.filter((q) => takenAt.has(q.id)).length;
  const usedBy = showTopic ? pathsUsingTopic(subject!, topic!) : [];

  // Selected master test
  let masterQuestions: MasterQuestion[] = [];
  if (spec && mRes) {
    const inSpec = new Set(spec.topics.map((t) => `${t.subject}/${t.slug}`));
    masterQuestions = ((mRes.data ?? []) as MasterQuestion[]).filter((q) => inSpec.has(`${q.subject}/${q.topic_slug}`));
  }
  const masterTaken = masterQuestions.filter((q) => takenAt.has(q.id)).length;
  const topicTitle = (slug: string) => spec?.topics.find((t) => t.slug === slug)?.title ?? slug;

  return (
    <div className="animate-panel-in">
        {spec ? (
          <>
            <div className="mb-4">
              <p className={`text-xs font-semibold uppercase tracking-wider ${SUBJECTS[spec.path.id].text}`}>
                {spec.path.label} · Master test
              </p>
              <h3 className="text-xl font-bold text-white">{spec.domain.name} Master Test</h3>
              <p className="text-sm text-gray-400 mt-1">
                {masterTaken} of {masterQuestions.length} pool questions taken ·{" "}
                {Math.min(MASTER_ATTEMPTS, Math.floor(masterTaken / MASTER_TEST_SIZE))} of {MASTER_ATTEMPTS} tests used
              </p>
            </div>
            {masterQuestions.length === 0 ? (
              <p className="text-sm text-gray-500">This master test has no questions yet.</p>
            ) : (
              <div className="space-y-3">
                {masterQuestions.map((q) => (
                  <PoolQuestionCard
                    key={q.id}
                    q={q}
                    greyed={takenAt.has(q.id)}
                    note={`${topicTitle(q.topic_slug)}${takenAt.has(q.id) ? ` · Taken ${shortDate(takenAt.get(q.id)!)}` : ""}`}
                  />
                ))}
              </div>
            )}
          </>
        ) : !subject || !topic ? (
          <div className="rounded-2xl border border-white/10 bg-gray-800/25 p-6 text-center">
            <p className="text-white font-semibold">Pick a topic or master test</p>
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
                {(testsDone.get(`${subject}/${topic}`) ?? 0) > 0 && (
                  <span className="text-green-400"> · {doneTitle(testsDone.get(`${subject}/${topic}`)!)}</span>
                )}
              </p>
              {(testsDone.get(`${subject}/${topic}`) ?? 0) > 0 && takenCount === 0 && (
                <p className="text-xs text-gray-500 mt-1">
                  Completed on the original fixed test, before this topic had a question pool — those questions aren&apos;t part of the pool.
                </p>
              )}
              {usedBy.length > 1 && (
                <p className="text-xs text-sky-300/80 mt-1">Shared pool — used by {usedBy.join(", ")}. Progress counts on every path.</p>
              )}
            </div>
            {questions.length === 0 ? (
              <p className="text-sm text-gray-500">This topic has no question pool yet.</p>
            ) : (
              <StudentPoolEditor
                userId={userId}
                subject={subject}
                topic={topic}
                questions={questions}
                taken={Object.fromEntries(questions.filter((q) => takenAt.has(q.id)).map((q) => [q.id, takenAt.get(q.id)!]))}
                blocked={overrides.filter((o) => o.mode === "block").map((o) => o.question_id)}
                extras={overrides.filter((o) => o.mode === "extra").map((o) => o.question_id)}
              />
            )}
          </>
        )}
    </div>
  );
}
