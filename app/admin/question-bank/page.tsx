import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { learningPaths } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";
import Collapsible from "@/components/collapsible";
import PoolQuestionCard from "@/components/admin/pool-question-card";

// Admin → Question Bank. View-only for now: every path's topic pools with their questions.
// (Access is restricted to admins by app/admin/layout.tsx.)

const POOL_SIZE = 50;

interface Props {
  searchParams: Promise<{ subject?: string; topic?: string; status?: string; section?: string }>;
}

interface CountRow {
  subject: string;
  topic_slug: string;
  status: "draft" | "active" | "retired";
}

interface QuestionRow {
  id: string;
  question: string;
  code: string | null;
  options: string[];
  correct: number;
  explanation: string;
  section: string | null;
  status: "draft" | "active" | "retired";
  updated_at: string;
}

function poolBadge(active: number) {
  if (active === 0) return <span className="text-xs text-gray-600">No pool yet</span>;
  const full = active >= POOL_SIZE;
  return (
    <span className={`text-xs font-semibold ${full ? "text-green-400" : "text-amber-400"}`}>
      {active}/{POOL_SIZE}
    </span>
  );
}

function href(params: Record<string, string | undefined>) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]);
  return `/admin/question-bank?${qs.toString()}`;
}

export default async function QuestionBankPage({ searchParams }: Props) {
  const { subject, topic, status = "active", section } = await searchParams;
  const admin = createAdminClient();

  // Counts for the whole bank (small columns only).
  const { data: countData, error: countError } = await fetchAll<CountRow>((from, to) =>
    admin
      .from("pool_questions")
      .select("subject, topic_slug, status")
      .eq("kind", "topic")
      .order("id")
      .range(from, to)
  );

  if (countError) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-white mb-2">Question Bank</h1>
        <p className="text-sm text-red-400">Couldn&apos;t load the question bank: {countError.message}</p>
        <p className="text-xs text-gray-500 mt-2">Has migration 010_question_pools.sql been run?</p>
      </div>
    );
  }

  const counts = new Map<string, { active: number; draft: number; retired: number }>();
  for (const r of (countData ?? []) as CountRow[]) {
    const key = `${r.subject}/${r.topic_slug}`;
    const c = counts.get(key) ?? { active: 0, draft: 0, retired: 0 };
    c[r.status]++;
    counts.set(key, c);
  }
  const countFor = (s: string, t: string) => counts.get(`${s}/${t}`) ?? { active: 0, draft: 0, retired: 0 };
  const totalActive = [...counts.values()].reduce((n, c) => n + c.active, 0);

  // Selected topic
  let selectedQuestions: QuestionRow[] = [];
  let selectedTitle = "";
  if (subject && topic) {
    selectedTitle = getTopicBySlug(subject as never, topic)?.title ?? topic;
    const { data } = await admin
      .from("pool_questions")
      .select("id, question, code, options, correct, explanation, section, status, updated_at")
      .eq("kind", "topic")
      .eq("subject", subject)
      .eq("topic_slug", topic)
      .order("id");
    selectedQuestions = (data ?? []) as QuestionRow[];
  }
  const sections = [...new Set(selectedQuestions.map((q) => q.section).filter(Boolean))] as string[];
  const shown = selectedQuestions.filter(
    (q) =>
      (status === "all" || q.status === status) &&
      (!section || q.section === section)
  );
  const selectedCount = subject && topic ? countFor(subject, topic) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb + header */}
      <div className="flex items-center gap-2 text-xs text-gray-600 mb-6">
        <Link href="/admin" className="hover:text-gray-400 transition-colors">Admin</Link>
        <span>/</span>
        <span className="text-gray-400">Question Bank</span>
      </div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Question Bank</h1>
          <p className="text-sm text-gray-400 mt-1">
            Topic test pools for every learning path. Each topic needs {POOL_SIZE} active questions.
          </p>
        </div>
        <p className="text-sm text-gray-500">
          <span className="text-white font-semibold">{totalActive}</span> active questions
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8 lg:items-start">
        {/* ── Path / topic navigator ── */}
        <nav className="space-y-2 mb-8 lg:mb-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto pr-1">
          {learningPaths.map((path) => {
            const meta = SUBJECTS[path.id];
            const ownTopics = path.topics.filter((t) => !t.notCovered && !t.link);
            const linkedTopics = path.topics.filter((t) => !t.notCovered && t.link);
            const full = ownTopics.filter((t) => countFor(path.id, t.slug).active >= POOL_SIZE).length;
            const isOpen = subject === path.id || linkedTopics.some((t) => t.link?.subject === subject && t.link?.slug === topic);
            return (
              <Collapsible
                key={path.id}
                defaultOpen={isOpen}
                headerClassName="px-2 py-2 rounded-lg hover:bg-gray-800/40"
                title={<span className={`text-sm font-semibold ${meta.text}`}>{path.label}</span>}
                meta={<span className="text-xs text-gray-500">{full}/{ownTopics.length}</span>}
              >
                <div className="pl-6 pr-1 pb-2 space-y-0.5">
                  {ownTopics.map((t) => {
                    const active = subject === path.id && topic === t.slug;
                    return (
                      <Link
                        key={t.slug}
                        href={href({ subject: path.id, topic: t.slug })}
                        className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition-colors outline-none focus-visible:ring-1 focus-visible:ring-orange-400/50 ${
                          active ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800/40"
                        }`}
                      >
                        <span className="truncate">{t.title}</span>
                        {poolBadge(countFor(path.id, t.slug).active)}
                      </Link>
                    );
                  })}
                  {linkedTopics.length > 0 && (
                    <p className="pt-2 px-2 text-[11px] text-gray-600">
                      {linkedTopics.length} shared topic{linkedTopics.length === 1 ? "" : "s"} use another path&apos;s pool
                    </p>
                  )}
                </div>
              </Collapsible>
            );
          })}
        </nav>

        {/* ── Selected topic ── */}
        <section>
          {!subject || !topic ? (
            <div className="rounded-2xl border border-white/10 bg-gray-800/25 p-8 text-center">
              <p className="text-white font-semibold">Pick a topic</p>
              <p className="text-sm text-gray-400 mt-1">
                Choose a path and topic on the left to see its question pool. Green counts are full pools; amber are
                still being filled.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-5">
                <p className={`text-xs font-semibold uppercase tracking-wider ${SUBJECTS[subject as keyof typeof SUBJECTS]?.text ?? "text-gray-400"}`}>
                  {SUBJECTS[subject as keyof typeof SUBJECTS]?.label ?? subject}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold text-white">{selectedTitle}</h2>
                  <Link
                    href={`/admin/question-bank/edit?subject=${subject}&topic=${topic}`}
                    className="rounded-full bg-orange-400 hover:bg-orange-300 px-4 py-2 text-sm font-semibold text-gray-950 transition-colors"
                  >
                    Edit pool
                  </Link>
                </div>
                {selectedCount && (
                  <p className="text-sm text-gray-400 mt-1">
                    {selectedCount.active} active · {selectedCount.draft} draft · {selectedCount.retired} retired
                  </p>
                )}
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {(["active", "draft", "retired", "all"] as const).map((s) => (
                  <Link
                    key={s}
                    href={href({ subject, topic, status: s, section })}
                    className={`rounded-full px-3 py-1 text-xs capitalize border transition-colors ${
                      status === s ? "border-orange-400/60 bg-orange-400/10 text-orange-200" : "border-white/10 text-gray-400 hover:text-white"
                    }`}
                  >
                    {s}
                  </Link>
                ))}
                {sections.length > 0 && (
                  <>
                    <span className="mx-1 h-4 w-px bg-white/10" />
                    {sections.map((sec) => (
                      <Link
                        key={sec}
                        href={href({ subject, topic, status, section: section === sec ? undefined : sec })}
                        className={`rounded-full px-3 py-1 text-xs border transition-colors ${
                          section === sec ? "border-sky-400/60 bg-sky-400/10 text-sky-200" : "border-white/10 text-gray-500 hover:text-white"
                        }`}
                      >
                        {sec}
                      </Link>
                    ))}
                  </>
                )}
              </div>

              {shown.length === 0 ? (
                <p className="text-sm text-gray-500">
                  {selectedQuestions.length === 0 ? "This topic has no questions yet." : "No questions match these filters."}
                </p>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-gray-500">{shown.length} question{shown.length === 1 ? "" : "s"}</p>
                  {shown.map((q) => (
                    <PoolQuestionCard key={q.id} q={q} />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
