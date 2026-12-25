import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { courseName } from "@/lib/display-name";
import { Suspense } from "react";
import PoolNavLink from "@/components/admin/pool-nav-link";
import { PoolPanelSkeleton } from "@/components/admin/pool-skeletons";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPoolCounts } from "@/lib/pools/counts";
import { learningPaths } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";
import { TopicIcon, pathIcon } from "@/components/topic-icon";
import PoolQuestionCard from "@/components/admin/pool-question-card";
import { getMasterSpec, masterSpecsForPath, type MasterSpec } from "@/lib/pools/master";
import { pathTopicGroups, pathsUsingTopic, type NavTopic } from "@/lib/pools/path-topics";
import { QuestionSearchForm, QuestionSearchCount, QuestionSearchResults } from "./search";

export const metadata: Metadata = { title: "Question bank · Admin" };


// Admin → Question Bank: every path's topic pools (editable) and domain master pools (view-only).
// (Access is restricted to admins by app/admin/layout.tsx.)

// A topic pool is full at 75 active questions (15-question tests, five of them per student).
const POOL_SIZE = 75;

interface Props {
  searchParams: Promise<{ subject?: string; topic?: string; status?: string; section?: string; master?: string; mt?: string; path?: string; q?: string; page?: string }>;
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

function href(params: Record<string, string | undefined>) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]);
  return `/admin/question-bank?${qs.toString()}`;
}

export default async function QuestionBankPage({ searchParams }: Props) {
  await requireAdminPage();
  const { subject, topic, status = "active", section, master, mt, path: pathParam, q: rawQuery, page: pageParam } = await searchParams;
  const query = rawQuery?.trim() ? rawQuery.trim() : undefined;
  const searchPage = Math.max(1, Math.floor(Number(pageParam)) || 1);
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
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Admin</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Question bank</h1>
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

      <QuestionSearchForm q={query} />

      {query ? (
        // ── A search is open: matching questions from every course and topic ──
        <section aria-label="Search results" className="space-y-4">
          <p role="status" className="text-sm text-ink-muted">
            <Suspense key={`count:${query}:${searchPage}`} fallback="Searching…">
              <QuestionSearchCount q={query} page={searchPage} />
            </Suspense>
          </p>
          <Suspense key={`list:${query}:${searchPage}`} fallback={<div className="h-40 rounded-card border border-line bg-subtle animate-pulse" />}>
            <QuestionSearchResults q={query} page={searchPage} />
          </Suspense>
        </section>
      ) : (() => {
        // Three views, like the learning paths: path tiles → a path's topic and master tiles → a pool.
        const selectedPath = pathParam ?? (subject && learningPaths.some((pp) => pp.id === subject) ? subject : undefined);
        const tileBase =
          "group relative flex flex-col rounded-card border border-line bg-panel p-5 overflow-hidden transition-all hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/20";
        const chip = (ok: boolean, text: string, title: string) => (
          <span
            title={title}
            className={`rounded-full border px-2 py-0.5 text-[11px] tabular-nums ${ok ? "border-success/30 bg-success-tint text-success" : "border-warning/30 bg-warning-tint text-warning"}`}
          >
            {text}
          </span>
        );

        // ── A pool is open: back to its path, then the editor ──
        if (topic || master) {
          const back = selectedPath ?? subject;
          const backPath = learningPaths.find((pp) => pp.id === back);
          return (
            <div className="space-y-4">
              {backPath && (
                <Link href={href({ path: backPath.id })} className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors">
                  ← {backPath.label}
                </Link>
              )}
              <section className="tile-pop rounded-[22px] border border-line bg-panel p-4 sm:p-6">
                <Suspense key={JSON.stringify({ subject, topic, status, section, master, mt, pathParam })} fallback={<PoolPanelSkeleton />}>
                  <SelectedPanel
                    params={{ subject, topic, status, section, master, mt, pathParam }}
                    countFor={countFor}
                    masterTopicCount={masterTopicCount}
                    masterActive={masterActive}
                  />
                </Suspense>
              </section>
            </div>
          );
        }

        // ── A path is open: its topics by skill area, then its master tests ──
        const openPath = learningPaths.find((pp) => pp.id === selectedPath);
        if (openPath) {
          const meta = SUBJECTS[openPath.id];
          const groups = pathTopicGroups(openPath);
          const masters = masterSpecsForPath(openPath.id);
          return (
            <div className="space-y-8">
              <Link href="/admin/question-bank" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors">
                ← All paths
              </Link>
              <div className="tile-pop flex items-center gap-3 sm:gap-4">
                <span className={`w-12 h-12 shrink-0 rounded-card border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
                  <TopicIcon icon={pathIcon(openPath.id, openPath.label)} className="w-6 h-6" />
                </span>
                <h2 className="min-w-0 text-[22px] sm:text-[26px] font-bold tracking-tight text-ink [overflow-wrap:anywhere]">{openPath.label}</h2>
              </div>
              {groups.map((g) => (
                <div key={g.domain}>
                  <p className={`mb-3 text-sm font-semibold ${meta.text}`}>{g.domain}</p>
                  <div className="pop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3">
                    {g.topics.map((tp) => {
                      const c = countFor(tp.subject, tp.slug);
                      const shared = tp.subject !== openPath.id;
                      return (
                        <PoolNavLink
                          key={`${tp.subject}/${tp.slug}`}
                          href={href({ path: openPath.id, subject: tp.subject, topic: tp.slug })}
                          className="block rounded-[14px] border border-line bg-panel px-3.5 py-3 transition-all hover:border-primary/40 hover:-translate-y-0.5 outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="min-w-0 text-[13px] font-semibold text-ink leading-snug [overflow-wrap:anywhere]">{tp.title}</span>
                            {c.active === 0 ? (
                              <span className="shrink-0 text-[11px] text-ink-soft">No pool</span>
                            ) : (
                              chip(c.active >= POOL_SIZE, `${c.active}/${POOL_SIZE}`, `${c.active} active questions`)
                            )}
                          </span>
                          <span className="mt-1 block text-[11px] text-ink-muted">
                            {shared ? `Shared with ${courseName(tp.subject)}` : "This path"}
                            {c.draft > 0 && ` · ${c.draft} draft`}
                          </span>
                        </PoolNavLink>
                      );
                    })}
                  </div>
                </div>
              ))}
              {masters.length > 0 && (
                <div>
                  <p className="mb-3 text-sm font-semibold text-ink">Master tests</p>
                  <div className="pop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3">
                    {masters.map((spec) => {
                      const n = masterActive(spec);
                      return (
                        <PoolNavLink
                          key={spec.domainSlug}
                          href={href({ path: openPath.id, subject: openPath.id, master: spec.domainSlug })}
                          className="block rounded-[14px] border border-line bg-panel px-3.5 py-3 transition-all hover:border-primary/40 hover:-translate-y-0.5 outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="min-w-0 text-[13px] font-semibold text-ink leading-snug [overflow-wrap:anywhere]">{spec.domain.name} Master</span>
                            {n === 0 ? (
                              <span className="shrink-0 text-[11px] text-ink-soft">No pool</span>
                            ) : (
                              chip(masterReady(spec), `${n}/${spec.poolSize}`, `${n} active master questions`)
                            )}
                          </span>
                          <span className="mt-1 block text-[11px] text-ink-muted">{spec.topics.length} topics · 40 per test</span>
                        </PoolNavLink>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        }

        // ── No path picked: one tile per path ──
        return (
          <div className="pop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
            {learningPaths.map((pth) => {
              const meta = SUBJECTS[pth.id];
              const groups = pathTopicGroups(pth);
              const unique = new Map<string, NavTopic>();
              for (const g of groups) for (const tp of g.topics) unique.set(`${tp.subject}/${tp.slug}`, tp);
              const full = [...unique.values()].filter((tp) => countFor(tp.subject, tp.slug).active >= POOL_SIZE).length;
              const masters = masterSpecsForPath(pth.id);
              const ready = masters.filter(masterReady).length;
              return (
                <PoolNavLink key={pth.id} href={href({ path: pth.id })} className={tileBase}>
                  <span className="relative flex items-start justify-between gap-3">
                    <span className={`w-10 h-10 shrink-0 rounded-control border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
                      <TopicIcon icon={pathIcon(pth.id, pth.label)} />
                    </span>
                    <span className="flex flex-wrap justify-end gap-1.5">
                      {chip(full === unique.size, `${full}/${unique.size} topics`, `${full} of ${unique.size} topic pools full`)}
                      {masters.length > 0 && chip(ready === masters.length, `${ready}/${masters.length} masters`, `${ready} of ${masters.length} master pools full`)}
                    </span>
                  </span>
                  <span className={`relative mt-5 text-[17px] font-semibold ${meta.text}`}>{pth.label}</span>
                  <span className="relative mt-1 text-[13px] text-ink-muted">{groups.map((g) => g.domain).join(" · ")}</span>
                </PoolNavLink>
              );
            })}
          </div>
        );
      })()}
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
                <h2 className="text-xl sm:text-2xl font-bold text-ink [overflow-wrap:anywhere]">{selectedMaster.domain.name} Master Test</h2>
                <p className="text-sm text-ink-muted mt-1">
                  {masterActive(selectedMaster)}/{selectedMaster.poolSize} active · each test draws 40 questions using the
                  per-topic share below, and each student gets 3 tests. View only for now.
                </p>
              </div>

              {/* Scrolls sideways inside its box if a phone is ever too narrow for the three columns. */}
              <div className="mb-6 rounded-[16px] border border-line bg-panel overflow-x-auto">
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
                  <h2 className="min-w-0 text-xl sm:text-2xl font-bold text-ink [overflow-wrap:anywhere]">{selectedTitle}</h2>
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
                        className={`max-w-full rounded-full px-3 py-1 text-xs border transition-colors [overflow-wrap:anywhere] ${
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
