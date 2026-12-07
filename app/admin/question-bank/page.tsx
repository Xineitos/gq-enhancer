import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { learningPaths } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";
import Collapsible from "@/components/collapsible";
import PoolQuestionCard from "@/components/admin/pool-question-card";
import { getMasterSpec, masterSpecsForPath, type MasterSpec } from "@/lib/pools/master";

// Admin → Question Bank: every path's topic pools (editable) and domain master pools (view-only).
// (Access is restricted to admins by app/admin/layout.tsx.)

const POOL_SIZE = 50;

interface Props {
  searchParams: Promise<{ subject?: string; topic?: string; status?: string; section?: string; master?: string; mt?: string; path?: string }>;
}

interface CountRow {
  subject: string;
  topic_slug: string;
  status: "draft" | "active" | "retired";
}

interface MasterCountRow {
  path_id: string;
  subject: string;
  topic_slug: string;
  status: "draft" | "active" | "retired";
}

interface QuestionRow {
  id: string;
  subject?: string;
  topic_slug?: string;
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

interface NavTopic {
  subject: string;
  slug: string;
  title: string;
}

/** Every testable topic of a path, grouped by domain: its own topics, linked (shared) topics and area extras. */
function pathTopicGroups(path: (typeof learningPaths)[number]): { domain: string; topics: NavTopic[] }[] {
  return path.domains
    .map((d) => {
      const seen = new Set<string>();
      const topics: NavTopic[] = [];
      const add = (t: NavTopic) => {
        const k = `${t.subject}/${t.slug}`;
        if (!seen.has(k)) {
          seen.add(k);
          topics.push(t);
        }
      };
      for (const area of d.areas) {
        for (const t of area.topics) {
          if (t.notCovered) continue;
          add(t.link ? { subject: t.link.subject, slug: t.link.slug, title: t.title } : { subject: path.id, slug: t.slug, title: t.title });
        }
        for (const e of area.extras) {
          add({ subject: e.subject, slug: e.slug, title: getTopicBySlug(e.subject as never, e.slug)?.title ?? e.slug });
        }
      }
      return { domain: d.name, topics };
    })
    .filter((g) => g.topics.length > 0);
}

function href(params: Record<string, string | undefined>) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]);
  return `/admin/question-bank?${qs.toString()}`;
}

export default async function QuestionBankPage({ searchParams }: Props) {
  const { subject, topic, status = "active", section, master, mt, path: pathParam } = await searchParams;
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

  // Master pool counts: path → "subject/topic" → active questions.
  const { data: masterData } = await fetchAll<MasterCountRow>((from, to) =>
    admin.from("pool_questions").select("path_id, subject, topic_slug, status").eq("kind", "master").order("id").range(from, to)
  );
  const masterCounts = new Map<string, number>();
  for (const r of masterData) {
    if (r.status !== "active") continue;
    const key = `${r.path_id}|${r.subject}/${r.topic_slug}`;
    masterCounts.set(key, (masterCounts.get(key) ?? 0) + 1);
  }
  const masterTopicCount = (pathId: string, s: string, t: string) => masterCounts.get(`${pathId}|${s}/${t}`) ?? 0;
  const masterActive = (spec: MasterSpec) =>
    spec.topics.reduce((n, t) => n + masterTopicCount(spec.path.id, t.subject, t.slug), 0);
  const masterReady = (spec: MasterSpec) =>
    spec.topics.every((t) => masterTopicCount(spec.path.id, t.subject, t.slug) >= t.quota * 3);
  const totalMasterActive = masterData.filter((r) => r.status === "active").length;

  // Selected master pool
  const selectedMaster = subject && master ? getMasterSpec(subject, master) : null;
  let masterQuestions: QuestionRow[] = [];
  if (selectedMaster) {
    const { data } = await admin
      .from("pool_questions")
      .select("id, subject, topic_slug, question, code, options, correct, explanation, section, status, updated_at")
      .eq("kind", "master")
      .eq("path_id", selectedMaster.path.id)
      .in("topic_slug", selectedMaster.topics.map((t) => t.slug))
      .order("id");
    const inSpec = new Set(selectedMaster.topics.map((t) => `${t.subject}/${t.slug}`));
    masterQuestions = ((data ?? []) as QuestionRow[]).filter((q) => inSpec.has(`${q.subject}/${q.topic_slug}`));
  }
  const masterShown = masterQuestions.filter(
    (q) => (status === "all" || q.status === status) && (!mt || q.topic_slug === mt)
  );
  const masterTopicTitle = (slug?: string) => selectedMaster?.topics.find((t) => t.slug === slug)?.title ?? slug ?? "";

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
  const usedBy =
    subject && topic
      ? learningPaths
          .filter((p) => pathTopicGroups(p).some((g) => g.topics.some((t) => t.subject === subject && t.slug === topic)))
          .map((p) => p.label)
      : [];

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
            Topic test pools ({POOL_SIZE} questions each) and master test pools for every learning path.
          </p>
        </div>
        <p className="text-sm text-gray-500">
          <span className="text-white font-semibold">{totalActive}</span> topic ·{" "}
          <span className="text-white font-semibold">{totalMasterActive}</span> master questions
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8 lg:items-start">
        {/* ── Path / topic navigator ── */}
        <nav className="space-y-2 mb-8 lg:mb-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto pr-1">
          {learningPaths.map((path) => {
            const meta = SUBJECTS[path.id];
            const groups = pathTopicGroups(path);
            const unique = new Map<string, NavTopic>();
            for (const g of groups) for (const t of g.topics) unique.set(`${t.subject}/${t.slug}`, t);
            const full = [...unique.values()].filter((t) => countFor(t.subject, t.slug).active >= POOL_SIZE).length;
            const masters = masterSpecsForPath(path.id);
            const isOpen = pathParam ? pathParam === path.id : subject === path.id;
            return (
              <Collapsible
                key={path.id}
                defaultOpen={isOpen}
                headerClassName="px-2 py-2 rounded-lg hover:bg-gray-800/40"
                title={<span className={`text-sm font-semibold ${meta.text}`}>{path.label}</span>}
                meta={
                  <span className="flex flex-col items-end text-[11px] leading-tight text-gray-500">
                    <span>{full}/{unique.size} topics</span>
                    {masters.length > 0 && (
                      <span className={masters.every(masterReady) ? "text-green-400/80" : undefined}>
                        {masters.filter(masterReady).length}/{masters.length} master
                      </span>
                    )}
                  </span>
                }
              >
                <div className="pl-6 pr-1 pb-2 space-y-0.5">
                  {groups.map((g) => (
                    <div key={g.domain}>
                      <p className="pt-2 pb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">{g.domain}</p>
                      {g.topics.map((t) => {
                        const active = subject === t.subject && topic === t.slug && (!pathParam || pathParam === path.id);
                        const shared = t.subject !== path.id;
                        return (
                          <Link
                            key={`${t.subject}/${t.slug}`}
                            href={href({ path: path.id, subject: t.subject, topic: t.slug })}
                            className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition-colors outline-none focus-visible:ring-1 focus-visible:ring-orange-400/50 ${
                              active ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800/40"
                            }`}
                          >
                            <span className="truncate">
                              {t.title}
                              {shared && <span className="ml-1.5 text-[10px] text-gray-600">shared</span>}
                            </span>
                            {poolBadge(countFor(t.subject, t.slug).active)}
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                  {masters.length > 0 && (
                    <>
                      <p className="pt-3 pb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">Master tests</p>
                      {masters.map((spec) => {
                        const active = subject === path.id && master === spec.domainSlug;
                        const n = masterActive(spec);
                        return (
                          <Link
                            key={spec.domainSlug}
                            href={href({ path: path.id, subject: path.id, master: spec.domainSlug })}
                            className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition-colors outline-none focus-visible:ring-1 focus-visible:ring-orange-400/50 ${
                              active ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800/40"
                            }`}
                          >
                            <span className="truncate">{spec.domain.name}</span>
                            {n === 0 ? (
                              <span className="text-xs text-gray-600">No pool yet</span>
                            ) : (
                              <span className={`text-xs font-semibold ${masterReady(spec) ? "text-green-400" : "text-amber-400"}`}>
                                {n}/{spec.poolSize}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </>
                  )}
                </div>
              </Collapsible>
            );
          })}
        </nav>

        {/* ── Selected topic or master pool ── */}
        <section>
          {selectedMaster ? (
            <>
              <div className="mb-5">
                <p className={`text-xs font-semibold uppercase tracking-wider ${SUBJECTS[selectedMaster.path.id]?.text ?? "text-gray-400"}`}>
                  {selectedMaster.path.label} · Master test
                </p>
                <h2 className="text-2xl font-bold text-white">{selectedMaster.domain.name} Master Test</h2>
                <p className="text-sm text-gray-400 mt-1">
                  {masterActive(selectedMaster)}/{selectedMaster.poolSize} active · each test draws 40 questions using the
                  per-topic share below, and each student gets 3 tests. View only for now.
                </p>
              </div>

              <div className="mb-6 rounded-xl border border-white/10 overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-gray-800/40 text-gray-400">
                    <tr>
                      <th className="text-left font-medium px-3 py-2">Topic</th>
                      <th className="text-right font-medium px-3 py-2">Per test</th>
                      <th className="text-right font-medium px-3 py-2">In pool</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedMaster.topics.map((t) => {
                      const have = masterTopicCount(selectedMaster.path.id, t.subject, t.slug);
                      const need = t.quota * 3;
                      return (
                        <tr key={`${t.subject}/${t.slug}`} className="border-t border-white/5">
                          <td className="px-3 py-2">
                            <Link
                              href={href({ subject: selectedMaster.path.id, master: selectedMaster.domainSlug, status, mt: mt === t.slug ? undefined : t.slug })}
                              className={`hover:text-white ${mt === t.slug ? "text-sky-200" : "text-gray-300"}`}
                            >
                              {t.title}
                            </Link>
                          </td>
                          <td className="px-3 py-2 text-right text-gray-400">{t.quota}</td>
                          <td className={`px-3 py-2 text-right font-semibold ${have >= need ? "text-green-400" : "text-amber-400"}`}>
                            {have}/{need}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-6">
                {(["active", "draft", "retired", "all"] as const).map((s) => (
                  <Link
                    key={s}
                    href={href({ subject: selectedMaster.path.id, master: selectedMaster.domainSlug, status: s, mt })}
                    className={`rounded-full px-3 py-1 text-xs capitalize border transition-colors ${
                      status === s ? "border-orange-400/60 bg-orange-400/10 text-orange-200" : "border-white/10 text-gray-400 hover:text-white"
                    }`}
                  >
                    {s}
                  </Link>
                ))}
                {mt && (
                  <Link
                    href={href({ subject: selectedMaster.path.id, master: selectedMaster.domainSlug, status })}
                    className="rounded-full px-3 py-1 text-xs border border-sky-400/60 bg-sky-400/10 text-sky-200"
                  >
                    {masterTopicTitle(mt)} ✕
                  </Link>
                )}
              </div>

              {masterShown.length === 0 ? (
                <p className="text-sm text-gray-500">
                  {masterQuestions.length === 0 ? "This master test has no questions yet." : "No questions match these filters."}
                </p>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-gray-500">{masterShown.length} question{masterShown.length === 1 ? "" : "s"}</p>
                  {masterShown.map((q) => (
                    <PoolQuestionCard key={q.id} q={q} note={masterTopicTitle(q.topic_slug)} />
                  ))}
                </div>
              )}
            </>
          ) : !subject || !topic ? (
            <div className="rounded-2xl border border-white/10 bg-gray-800/25 p-8 text-center">
              <p className="text-white font-semibold">Pick a topic or master test</p>
              <p className="text-sm text-gray-400 mt-1">
                Choose a path on the left, then a topic or one of its master tests, to see the question pool. Green
                counts are full pools; amber are still being filled.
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
                {usedBy.length > 1 && (
                  <p className="text-xs text-sky-300/80 mt-1">
                    Shared pool — used by {usedBy.join(", ")}. Edits apply to every path.
                  </p>
                )}
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {(["active", "draft", "retired", "all"] as const).map((s) => (
                  <Link
                    key={s}
                    href={href({ path: pathParam, subject, topic, status: s, section })}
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
                        href={href({ path: pathParam, subject, topic, status, section: section === sec ? undefined : sec })}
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
