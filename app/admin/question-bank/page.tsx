import Link from "next/link";
import { Suspense } from "react";
import PoolNavLink from "@/components/admin/pool-nav-link";
import { PoolPanelSkeleton } from "@/components/admin/pool-skeletons";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPoolCounts } from "@/lib/pools/counts";
import { learningPaths } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";
import Collapsible from "@/components/collapsible";
import PoolQuestionCard from "@/components/admin/pool-question-card";
import { getMasterSpec, masterSpecsForPath, type MasterSpec } from "@/lib/pools/master";
import { pathTopicGroups, pathsUsingTopic, type NavTopic } from "@/lib/pools/path-topics";

// Admin → Question Bank: every path's topic pools (editable) and domain master pools (view-only).
// (Access is restricted to admins by app/admin/layout.tsx.)

// A topic pool is full at 75 active questions (15-question tests, five of them per student).
const POOL_SIZE = 75;

interface Props {
  searchParams: Promise<{ subject?: string; topic?: string; status?: string; section?: string; master?: string; mt?: string; path?: string }>;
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
  if (active === 0) return <span className="text-xs text-ink-soft">No pool yet</span>;
  const full = active >= POOL_SIZE;
  return (
    <span className={`text-xs font-semibold ${full ? "text-ink" : "text-ink-muted"}`}>
      {active}/{POOL_SIZE}
    </span>
  );
}

function href(params: Record<string, string | undefined>) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]);
  return `/admin/question-bank?${qs.toString()}`;
}

export default async function QuestionBankPage({ searchParams }: Props) {
  const { subject, topic, status = "active", section, master, mt, path: pathParam } = await searchParams;
  const admin = createAdminClient();

  const countRes = await getPoolCounts(admin);

  if (countRes.error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-ink mb-2">Question Bank</h1>
        <p className="text-sm text-danger">Couldn&apos;t load the question bank: {countRes.error.message}</p>
        <p className="text-xs text-ink-muted mt-2">Has migration 010_question_pools.sql been run?</p>
      </div>
    );
  }

  const counts = new Map<string, { active: number; draft: number; retired: number }>();
  const masterCounts = new Map<string, number>(); // "path|subject/topic" → active master questions
  let totalMasterActive = 0;
  for (const r of countRes.data) {
    if (r.kind === "master") {
      if (r.status !== "active") continue;
      const key = `${r.path_id}|${r.subject}/${r.topic_slug}`;
      masterCounts.set(key, (masterCounts.get(key) ?? 0) + r.n);
      totalMasterActive += r.n;
    } else {
      const key = `${r.subject}/${r.topic_slug}`;
      const c = counts.get(key) ?? { active: 0, draft: 0, retired: 0 };
      c[r.status] += r.n;
      counts.set(key, c);
    }
  }
  const countFor = (s: string, t: string) => counts.get(`${s}/${t}`) ?? { active: 0, draft: 0, retired: 0 };
  const totalActive = [...counts.values()].reduce((n, c) => n + c.active, 0);
  const masterTopicCount = (pathId: string, s: string, t: string) => masterCounts.get(`${pathId}|${s}/${t}`) ?? 0;
  const masterActive = (spec: MasterSpec) =>
    spec.topics.reduce((n, t) => n + masterTopicCount(spec.path.id, t.subject, t.slug), 0);
  const masterReady = (spec: MasterSpec) =>
    spec.topics.every((t) => masterTopicCount(spec.path.id, t.subject, t.slug) >= t.quota * 3);


  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0">
      {/* Breadcrumb + header */}
      <div className="flex items-center gap-2 text-xs text-ink-soft mb-6">
        <Link href="/admin" className="hover:text-ink-muted transition-colors">Admin</Link>
        <span>/</span>
        <span className="text-ink-muted">Question Bank</span>
      </div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-ink">Question Bank</h1>
          <p className="text-sm text-ink-muted mt-1">
            Topic test pools ({POOL_SIZE} active questions each) and master test pools for every learning path.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-line bg-panel px-3 py-1 text-[12px] text-ink-muted">
            <span className="text-ink font-semibold tabular-nums">{totalActive.toLocaleString()}</span> topic questions
          </span>
          <span className="rounded-full border border-line bg-panel px-3 py-1 text-[12px] text-ink-muted">
            <span className="text-ink font-semibold tabular-nums">{totalMasterActive.toLocaleString()}</span> master questions
          </span>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-6 lg:items-start">
        {/* ── Path / topic navigator ── */}
        <nav className="rounded-[22px] border border-line bg-panel p-3 space-y-0.5 mb-6 lg:mb-0 lg:sticky lg:top-0 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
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
                headerClassName="px-2.5 py-2.5 rounded-[12px] hover:bg-subtle"
                title={<span className={`text-sm font-semibold ${meta.text}`}>{path.label}</span>}
                meta={
                  <span className="flex shrink-0 items-center gap-1 text-[11px] tabular-nums">
                    <span
                      title={`${full} of ${unique.size} topic pools full`}
                      className={`rounded-full border px-1.5 py-0.5 ${full === unique.size ? "border-success/30 bg-success-tint text-success" : "border-warning/30 bg-warning-tint text-warning"}`}
                    >
                      {full}/{unique.size}
                    </span>
                    {masters.length > 0 && (
                      <span
                        title={`${masters.filter(masterReady).length} of ${masters.length} master pools full`}
                        className={`rounded-full border px-1.5 py-0.5 ${masters.every(masterReady) ? "border-success/30 bg-success-tint text-success" : "border-warning/30 bg-warning-tint text-warning"}`}
                      >
                        M {masters.filter(masterReady).length}/{masters.length}
                      </span>
                    )}
                  </span>
                }
              >
                <div className="pl-6 pr-1 pb-2 space-y-0.5">
                  {groups.map((g) => (
                    <div key={g.domain}>
                      <p className="pt-2 pb-1 px-2 text-[11px] font-semibold text-ink">{g.domain}</p>
                      {g.topics.map((t) => {
                        const active = subject === t.subject && topic === t.slug && (!pathParam || pathParam === path.id);
                        const shared = t.subject !== path.id;
                        return (
                          <PoolNavLink
                            key={`${t.subject}/${t.slug}`}
                            href={href({ path: path.id, subject: t.subject, topic: t.slug })}
                            className={`flex items-center justify-between gap-2 rounded-[10px] px-2 py-1.5 text-xs transition-colors outline-none focus-visible:ring-1 focus-visible:ring-primary/30 ${
                              active ? "bg-subtle text-ink" : "text-ink-muted hover:text-ink hover:bg-subtle"
                            }`}
                          >
                            <span className="truncate">
                              {t.title}
                              {shared && <span className="ml-1.5 text-[11px] text-ink-soft">shared</span>}
                            </span>
                            {poolBadge(countFor(t.subject, t.slug).active)}
                          </PoolNavLink>
                        );
                      })}
                    </div>
                  ))}
                  {masters.length > 0 && (
                    <>
                      <p className="pt-3 pb-1 px-2 text-[11px] font-semibold text-ink">Master tests</p>
                      {masters.map((spec) => {
                        const active = subject === path.id && master === spec.domainSlug;
                        const n = masterActive(spec);
                        return (
                          <PoolNavLink
                            key={spec.domainSlug}
                            href={href({ path: path.id, subject: path.id, master: spec.domainSlug })}
                            className={`flex items-center justify-between gap-2 rounded-[10px] px-2 py-1.5 text-xs transition-colors outline-none focus-visible:ring-1 focus-visible:ring-primary/30 ${
                              active ? "bg-subtle text-ink" : "text-ink-muted hover:text-ink hover:bg-subtle"
                            }`}
                          >
                            <span className="truncate">{spec.domain.name}</span>
                            {n === 0 ? (
                              <span className="text-xs text-ink-soft">No pool yet</span>
                            ) : (
                              <span className={`text-xs font-semibold ${masterReady(spec) ? "text-ink" : "text-ink-muted"}`}>
                                {n}/{spec.poolSize}
                              </span>
                            )}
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

        {/* ── Selected topic or master pool ── */}
        <section>
          <Suspense
            key={JSON.stringify({ subject, topic, status, section, master, mt, pathParam })}
            fallback={<PoolPanelSkeleton />}
          >
            <SelectedPanel
              params={{ subject, topic, status, section, master, mt, pathParam }}
              countFor={countFor}
              masterTopicCount={masterTopicCount}
              masterActive={masterActive}
            />
          </Suspense>
        </section>
      </div>
    </div>
  );
}

interface PanelParams {
  subject?: string;
  topic?: string;
  status: string;
  section?: string;
  master?: string;
  mt?: string;
  pathParam?: string;
}

/** Right-hand panel: loads the selected topic or master pool. Shown inside a keyed Suspense so a
 *  click shows a placeholder straight away and the questions fade in when they arrive. */
async function SelectedPanel({
  params: { subject, topic, status, section, master, mt, pathParam },
  countFor,
  masterTopicCount,
  masterActive,
}: {
  params: PanelParams;
  countFor: (s: string, t: string) => { active: number; draft: number; retired: number };
  masterTopicCount: (pathId: string, s: string, t: string) => number;
  masterActive: (spec: MasterSpec) => number;
}) {
  const admin = createAdminClient();
  const selectedMaster = subject && master ? getMasterSpec(subject, master) : null;
  const QUESTION_COLS = "id, subject, topic_slug, question, code, options, correct, explanation, section, status, updated_at";
  const [masterRes, topicRes] = await Promise.all([
    selectedMaster
      ? admin
          .from("pool_questions")
          .select(QUESTION_COLS)
          .eq("kind", "master")
          .eq("path_id", selectedMaster.path.id)
          .in("topic_slug", selectedMaster.topics.map((t) => t.slug))
          .order("id")
      : null,
    subject && topic && !master
      ? admin.from("pool_questions").select(QUESTION_COLS).eq("kind", "topic").eq("subject", subject).eq("topic_slug", topic).order("id")
      : null,
  ]);

  // Selected master pool
  let masterQuestions: QuestionRow[] = [];
  if (selectedMaster && masterRes) {
    const inSpec = new Set(selectedMaster.topics.map((t) => `${t.subject}/${t.slug}`));
    masterQuestions = ((masterRes.data ?? []) as QuestionRow[]).filter((q) => inSpec.has(`${q.subject}/${q.topic_slug}`));
  }
  const masterShown = masterQuestions.filter(
    (q) => (status === "all" || q.status === status) && (!mt || q.topic_slug === mt)
  );
  const masterTopicTitle = (slug?: string) => selectedMaster?.topics.find((t) => t.slug === slug)?.title ?? slug ?? "";

  // Selected topic
  const selectedQuestions = ((topicRes?.data ?? []) as QuestionRow[]);
  const selectedTitle = subject && topic ? getTopicBySlug(subject as never, topic)?.title ?? topic : "";
  const sections = [...new Set(selectedQuestions.map((q) => q.section).filter(Boolean))] as string[];
  const shown = selectedQuestions.filter(
    (q) =>
      (status === "all" || q.status === status) &&
      (!section || q.section === section)
  );
  const selectedCount = subject && topic ? countFor(subject, topic) : null;
  const usedBy = subject && topic ? pathsUsingTopic(subject, topic) : [];

  return (
    <div className="animate-panel-in">
          {selectedMaster ? (
            <>
              <div className="mb-5">
                <p className={`text-xs font-semibold uppercase tracking-wider ${SUBJECTS[selectedMaster.path.id]?.text ?? "text-ink-muted"}`}>
                  {selectedMaster.path.label} · Master test
                </p>
                <h2 className="text-2xl font-bold text-ink">{selectedMaster.domain.name} Master Test</h2>
                <p className="text-sm text-ink-muted mt-1">
                  {masterActive(selectedMaster)}/{selectedMaster.poolSize} active · each test draws 40 questions using the
                  per-topic share below, and each student gets 3 tests. View only for now.
                </p>
              </div>

              <div className="mb-6 rounded-[16px] border border-line bg-panel overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-subtle text-ink-muted">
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
                        <tr key={`${t.subject}/${t.slug}`} className="border-t border-line">
                          <td className="px-3 py-2">
                            <Link
                              href={href({ subject: selectedMaster.path.id, master: selectedMaster.domainSlug, status, mt: mt === t.slug ? undefined : t.slug })}
                              className={`hover:text-ink ${mt === t.slug ? "text-ink" : "text-ink"}`}
                            >
                              {t.title}
                            </Link>
                          </td>
                          <td className="px-3 py-2 text-right text-ink-muted">{t.quota}</td>
                          <td className={`px-3 py-2 text-right font-semibold ${have >= need ? "text-ink" : "text-ink-muted"}`}>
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
                      status === s ? "border-primary/30 bg-tint-active text-primary" : "border-line text-ink-muted hover:text-ink"
                    }`}
                  >
                    {s}
                  </Link>
                ))}
                {mt && (
                  <Link
                    href={href({ subject: selectedMaster.path.id, master: selectedMaster.domainSlug, status })}
                    className="rounded-full px-3 py-1 text-xs border border-line bg-tint text-ink"
                  >
                    {masterTopicTitle(mt)} ✕
                  </Link>
                )}
              </div>

              {masterShown.length === 0 ? (
                <p className="text-sm text-ink-muted">
                  {masterQuestions.length === 0 ? "This master test has no questions yet." : "No questions match these filters."}
                </p>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-ink-muted">{masterShown.length} question{masterShown.length === 1 ? "" : "s"}</p>
                  {masterShown.map((q) => (
                    <PoolQuestionCard key={q.id} q={q} note={masterTopicTitle(q.topic_slug)} />
                  ))}
                </div>
              )}
            </>
          ) : !subject || !topic ? (
            <div className="rounded-[22px] border border-line bg-panel p-8 text-center">
              <p className="text-ink font-semibold">Pick a topic or master test</p>
              <p className="text-sm text-ink-muted mt-1">
                Choose a path on the left, then a topic or one of its master tests, to see the question pool. Green
                counts are full pools; amber are still being filled.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-5">
                <p className={`text-xs font-semibold uppercase tracking-wider ${SUBJECTS[subject as keyof typeof SUBJECTS]?.text ?? "text-ink-muted"}`}>
                  {SUBJECTS[subject as keyof typeof SUBJECTS]?.label ?? subject}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold text-ink">{selectedTitle}</h2>
                  <Link
                    href={`/admin/question-bank/edit?subject=${subject}&topic=${topic}`}
                    className="inline-flex items-center justify-center h-[39px] px-3 rounded-control text-sm font-semibold bg-primary hover:bg-primary-hover text-on-solid transition-colors"
                  >
                    Edit pool
                  </Link>
                </div>
                {selectedCount && (
                  <p className="text-sm text-ink-muted mt-1">
                    {selectedCount.active} active · {selectedCount.draft} draft · {selectedCount.retired} retired
                  </p>
                )}
                {usedBy.length > 1 && (
                  <p className="text-xs text-ink mt-1">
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
                      status === s ? "border-primary/30 bg-tint-active text-primary" : "border-line text-ink-muted hover:text-ink"
                    }`}
                  >
                    {s}
                  </Link>
                ))}
                {sections.length > 0 && (
                  <>
                    <span className="mx-1 h-4 w-px bg-subtle" />
                    {sections.map((sec) => (
                      <Link
                        key={sec}
                        href={href({ path: pathParam, subject, topic, status, section: section === sec ? undefined : sec })}
                        className={`rounded-full px-3 py-1 text-xs border transition-colors ${
                          section === sec ? "border-line bg-tint text-ink" : "border-line text-ink-muted hover:text-ink"
                        }`}
                      >
                        {sec}
                      </Link>
                    ))}
                  </>
                )}
              </div>

              {shown.length === 0 ? (
                <p className="text-sm text-ink-muted">
                  {selectedQuestions.length === 0 ? "This topic has no questions yet." : "No questions match these filters."}
                </p>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-ink-muted">{shown.length} question{shown.length === 1 ? "" : "s"}</p>
                  {shown.map((q) => (
                    <PoolQuestionCard key={q.id} q={q} />
                  ))}
                </div>
              )}
            </>
          )}
    </div>
  );
}
