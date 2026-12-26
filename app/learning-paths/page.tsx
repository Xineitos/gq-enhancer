import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getLearningPath } from "@/lib/paths/data";
import { visiblePathIds } from "@/lib/paths/access";
import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { learningPaths, type PathTopic } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS, type SubjectMeta } from "@/lib/subjects";
import { NotCoveredBadge } from "@/components/not-covered-notice";
import { masterSpecsForPath, MASTER_TEST_SIZE, slugify } from "@/lib/pools/master";
import PopLink from "@/components/pop-link";
import { reviewByDomain, type ReviewTopic } from "@/lib/pools/review";
import { topicProgress } from "@/lib/pools/progress";
import ShowUncoveredToggle from "@/components/show-uncovered-toggle";
import { TopicIcon, pathIcon } from "@/components/topic-icon";
import PathSwitcher, { type PathTab } from "./path-switcher";
import { TopicCard, topicStatus, topicStateCounts } from "./topic-card";
import { pathTopicCount, topicCountLabel } from "@/lib/paths/topic-count";
import { pathTopicGroups } from "@/lib/pools/path-topics";
import { currentPathId, startedPathIds } from "@/lib/paths/current-path";
import type { ProgressMap } from "@/lib/pools/progress";
import { topicAttempts, masterAttempts, type Attempts } from "@/lib/pools/remaining";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { customPathsForUser } from "@/lib/custom-master-paths";
import CustomMasterPathView from "./custom-master-path";

export const metadata: Metadata = { title: "Learning Paths" };


interface Props {
  /** custom = id of a custom master path to show instead of a learning path */
  searchParams: Promise<{ path?: string | string[]; uncovered?: string; custom?: string; tab?: string; domain?: string }>;
}


function pathTopicCard(
  pathId: string,
  t: PathTopic,
  progress: ProgressMap,
  meta: SubjectMeta,
  attempts: Map<string, Attempts>,
  pop?: number,
  seq?: { step: number; index: number; count: number }
) {
  const subject = t.link?.subject ?? pathId;
  const slug = t.link?.slug ?? t.slug;
  return (
    <TopicCard
      key={t.slug}
      href={`/topics/${subject}/${slug}?path=${pathId}`}
      title={t.title}
      body={
        <>
          <span className="text-ink-muted font-semibold">{getLearningPath(pathId)?.custom ? "What you'll learn: " : "What GQ expects: "}</span>
          {t.expects}
        </>
      }
      status={topicStatus(subject, slug)}
      notCovered={t.notCovered}
      progress={progress.get(`${subject}/${slug}`)}
      meta={meta}
      attempts={attempts.get(`${subject}/${slug}`)}
      pop={pop}
      seq={seq}
    />
  );
}

export default async function LearningPathsPage({ searchParams }: Props) {
  const supabase = await createClient();
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const sp = await searchParams;
  const requested = sp.path;
  const showUncovered = sp.uncovered === "1";
  // Only the paths an admin has made available to this student, plus their custom master paths, and
  // every topic / master result (they pick the path to open and feed the scores below).
  // Results are paged (fetchAll): PostgREST returns at most 1000 rows per request.
  const [visible, customPaths, { data: results }, { data: masterRows }] = await Promise.all([
    visiblePathIds(user.id),
    customPathsForUser(user.id),
    fetchAll<{ subject: string; topic_slug: string; score: number; total: number; created_at: string; path_id: string | null }>((from, to) =>
      supabase.from("topic_test_results").select("subject, topic_slug, score, total, created_at, path_id").eq("user_id", user.id).order("id").range(from, to)
    ),
    // Every master result, not just this path's: a miss in another path's (or an original) master test
    // that covers a shared topic counts here too.
    fetchAll<{
      id: string; subject: string; test_key: string | null; score: number; total: number; created_at: string;
      missed_topics: string[] | null; topic_scores: Record<string, { correct: number; total: number }> | null;
    }>((from, to) =>
      supabase.from("master_test_results").select("id, subject, test_key, score, total, created_at, missed_topics, topic_scores").eq("user_id", user.id).order("id").range(from, to)
    ),
  ]);
  const paths = learningPaths.filter((p) => visible.has(p.id));
  if (paths.length === 0 && customPaths.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-tint rounded-tag px-6 py-8 text-center">
          <p className="text-sm font-bold text-ink">No learning paths available yet</p>
          <p className="text-sm text-ink-muted mt-1">Your admin hasn&apos;t opened a learning path for you. Paths will appear here once they do.</p>
        </div>
      </div>
    );
  }
  // The student's own paths (taken a test in) and the one to open by default: the Dashboard's rule
  // (lib/paths/current-path.ts), so both pages start from the same path.
  const started = startedPathIds(results ?? [], masterRows ?? []);
  const currentId = currentPathId(results ?? [], masterRows ?? [], (id) => paths.some((p) => p.id === id));

  // Path menu: learning paths first, then custom master paths (made for this student, so always theirs).
  const tabs: PathTab[] = [
    ...paths.map((p) => ({
      id: p.id,
      label: p.label,
      href: `/learning-paths?path=${p.id}${showUncovered ? "&uncovered=1" : ""}`,
      text: SUBJECTS[p.id].text,
      badge: SUBJECTS[p.id].badge,
      icon: pathIcon(p.id, p.label),
      mine: started.has(p.id),
    })),
    ...customPaths.map((c) => ({ id: c.id, label: c.name, href: `/learning-paths?custom=${c.id}`, text: "text-ink", badge: "bg-tint border-line", icon: "star" as const, mine: true })),
  ];
  const activeCustom = customPaths.find((c) => c.id === sp.custom) ?? (paths.length === 0 ? customPaths[0] : undefined);
  if (activeCustom) {
    return (
      <PageShell
        tabs={tabs}
        activeId={activeCustom.id}
        viewKey={`${activeCustom.id}/${sp.tab ?? ""}/${sp.domain ?? ""}`}
        hideTabs={sp.tab === "topics" && !!sp.domain}
      >
        <CustomMasterPathView userId={user.id} path={activeCustom} tab={sp.tab === "topics" ? "topics" : "tests"} area={sp.domain} />
      </PageShell>
    );
  }

  // The path asked for, else the student's current path (their latest test), else the first one they can open.
  const active = paths.find((p) => p.id === requested) ?? paths.find((p) => p.id === currentId) ?? paths[0];
  const meta = SUBJECTS[active.id];

  // GQ-gap areas and topics are hidden unless "Show uncovered topics" is ticked.
  const visibleDomains = active.domains
    .map((d) => ({
      ...d,
      areas: d.areas
        .filter((a) => showUncovered || !a.notCovered)
        .map((a) => ({ ...a, topics: a.topics.filter((t) => showUncovered || !t.notCovered) })),
    }))
    .filter((d) => d.areas.length > 0);
  // ?domain= opens one skill domain; an unknown slug falls back to the domain cards.
  const openDomain = visibleDomains.some((d) => slugify(d.name) === sp.domain) ? sp.domain : undefined;

  // One topic count for the path (lib/paths/topic-count.ts), the same number the Dashboard shows:
  // covered topics (own, linked and area extras, each once per domain) plus "planned" GQ-gap topics.
  // Every total on this page — subtitle, stats, content note and domain cards — comes from these lists.
  const pathCount = pathTopicCount(active);
  const topicGroups = pathTopicGroups(active);
  const groupKeys = (domainName: string) =>
    topicGroups.find((g) => g.domain === domainName)?.topics.map((t) => `${t.subject}/${t.slug}`) ?? [];
  const allGroupKeys = topicGroups.flatMap((g) => g.topics.map((t) => `${t.subject}/${t.slug}`));

  // Scores, master pool counts and tests left (from pool usage) load in parallel.
  const pathTopicKeys = [
    ...active.topics.filter((t) => !t.notCovered).map((t) => ({ subject: t.link?.subject ?? active.id, slug: t.link?.slug ?? t.slug })),
    ...active.domains.flatMap((d) => d.areas.flatMap((a) => a.extras.map((e) => ({ subject: e.subject, slug: e.slug })))),
  ];
  const [topicLeft, masterLeft] = await Promise.all([
    topicAttempts(user.id, pathTopicKeys),
    masterAttempts(user.id, masterSpecsForPath(active.id)),
  ]);
  // Topics of this path's master tests that are missed (the shared rule in lib/pools/progress.ts).
  const review = reviewByDomain(active.id, masterRows ?? [], results ?? []);
  const reviewFor = (domainName: string) => [...review.values()].find((r) => r.spec.domain.name === domainName)?.topics ?? [];
  // Per topic: best score shown on its card (best since its last master miss, else best ever), and
  // whether it is at 100% / to review / in progress — the same rule as the dashboard. Topic cards and
  // the domain cards above them both read it through topicState (topic-card.tsx).
  const progress = topicProgress(results ?? [], masterRows ?? []);

  // Domain master tests: ready once the test can be started — every topic has at least its quota of
  // master questions (masterStocked, the rule startMasterTest uses; masterAttempts only lists those).
  const masters = new Map(
    masterSpecsForPath(active.id).map((spec) => [spec.domain.name, { spec, ready: masterLeft.has(spec.key) }])
  );

  // This path's own results (the profile page's info, scoped to the path): topic tests taken from
  // the path's topics, its master tests, averages and topics at 100%.
  const pct100 = (s: number, tot: number) => Math.round((s / Math.max(1, tot)) * 100);
  const pathKeys = new Set(allGroupKeys);
  const pathTopicResults = (results ?? []).filter((r) => pathKeys.has(`${r.subject}/${r.topic_slug}`));
  const pathMasterResults = (masterRows ?? []).filter((r) => (r.test_key ?? "").startsWith(`${active.id}:`)).sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  const pathPcts = [...pathTopicResults, ...pathMasterResults].map((r) => pct100(r.score, r.total));
  const pathAvg = pathPcts.length ? Math.round(pathPcts.reduce((a, b) => a + b, 0) / pathPcts.length) : null;
  const pathMastered = topicStateCounts(allGroupKeys, progress).done;
  const tone = (v: number) => (v === 100 ? "text-perfect" : v >= 80 ? "text-success" : v >= 60 ? "text-warning" : "text-danger");
  const attemptsOf = (specKey: string) => pathMasterResults.filter((r) => r.test_key === specKey);

  // Running position for the topic cards' one-by-one pop-in on a domain page.
  let popIndex = 0;
  // Content status of the path's counted topics, as their cards show it: area extras are always
  // ready; the path's own and linked topics are ready once their lesson is written.
  const cardStatus = new Map<string, "ready" | "lesson" | "skeleton">();
  for (const d of active.domains) {
    for (const a of d.areas) {
      for (const t of a.topics) {
        const subject = t.link?.subject ?? active.id;
        const slug = t.link?.slug ?? t.slug;
        cardStatus.set(`${subject}/${slug}`, topicStatus(subject, slug));
      }
      for (const e of a.extras) cardStatus.set(`${e.subject}/${e.slug}`, "ready");
    }
  }
  const statuses = allGroupKeys.map((k) => cardStatus.get(k) ?? "skeleton");
  const readyCount = statuses.filter((st) => st === "ready").length;
  const lessonCount = statuses.filter((st) => st === "lesson").length;
  const statusParts = [
    readyCount > 0 && `${readyCount} ready with lessons and tests`,
    lessonCount > 0 && `${lessonCount} with lessons (tests coming)`,
  ].filter(Boolean);
  const comingSoon = pathCount.topics - readyCount - lessonCount;
  const plannedNote = pathCount.planned > 0 ? ` ${pathCount.planned} more ${pathCount.planned === 1 ? "is" : "are"} planned (not covered in the GQ as yet).` : "";

  return (
    <PageShell tabs={tabs} activeId={active.id} viewKey={`${active.id}/${openDomain ?? ""}`} hideTabs={!!openDomain}>
      {/* Path header and content notice: only on the domain cards view. */}
      {!openDomain && (
      <>
      <div className="mb-6">
        <p className="text-ink-muted text-sm">
          {visibleDomains.length} skill domain{visibleDomains.length === 1 ? "" : "s"} · {topicCountLabel(pathCount)}. Pick a domain to see its topics and master test.
        </p>
        <div className="mt-3">
          {!active.custom && <ShowUncoveredToggle hiddenCount={pathCount.planned} />}
        </div>
      </div>

      {/* Content status notice */}
      <div className="mb-10 rounded-card border border-line bg-subtle px-4 py-3 text-xs text-ink-muted">
        {active.custom
          ? "Custom course (not part of the GQ). Every topic has a lesson and a topic test, and each skill area has a master test."
          : statusParts.length > 0
          ? readyCount === pathCount.topics
            ? `All ${pathCount.topics} topics have a lesson and a topic test.${plannedNote}`
            : `${statusParts.join(", ")}${comingSoon > 0 ? `; ${comingSoon} coming soon` : ""}.${plannedNote}`
          : `Lessons and tests for this path are coming soon. The topic list follows the GQ Roles Curriculum.${plannedNote}`}
      </div>
      </>
      )}

      {/* Master-test review list for the whole path, above the domain tiles. */}
      {!openDomain && review.size > 0 && (
        <ReviewPanel
          pathId={active.id}
          groups={[...review.values()].map((r) => ({ title: `${r.spec.domain.name} Master`, topics: r.topics }))}
        />
      )}

      {/* Your results in this path */}
      {!openDomain && pathPcts.length > 0 && (
        <div className="mb-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Topic tests taken", value: String(pathTopicResults.length), cls: "text-ink" },
            { label: "Average score", value: pathAvg === null ? "—" : `${pathAvg}%`, cls: pathAvg === null ? "text-ink" : tone(pathAvg) },
            { label: "Topics at 100%", value: `${pathMastered} / ${pathCount.topics}`, cls: "text-ink" },
            {
              label: "Master tests taken",
              value: String(pathMasterResults.length),
              cls: "text-ink",
              sub: pathMasterResults.length ? `best ${Math.max(...pathMasterResults.map((r) => pct100(r.score, r.total)))}%` : undefined,
            },
          ].map((s) => (
            <div key={s.label} className="rounded-card border border-line bg-panel px-4 py-3">
              <p className="text-[12px] text-ink-muted">{s.label}</p>
              <p className={`text-[22px] leading-tight font-semibold mt-0.5 tabular-nums ${s.cls}`}>
                {s.value}
                {s.sub && <span className="ml-2 text-[12px] font-normal text-ink-soft">{s.sub}</span>}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* No domain picked: one card per skill domain. */}
      {!openDomain && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
          {visibleDomains.map((domain, i) => {
            // The domain's counted topics (its share of the path total, so the cards add up to it),
            // each read with the same rule as its topic card. Planned topics are listed only when shown.
            const keys = groupKeys(domain.name);
            const total = keys.length;
            const planned = domain.areas.reduce((n, a) => n + a.topics.filter((t) => t.notCovered).length, 0);
            const counts = topicStateCounts(keys, progress);
            const mastered = counts.done;
            const tried = counts.progress;
            const m = masters.get(domain.name);
            const left = m ? masterLeft.get(m.spec.key) : undefined;
            const state = mastered === total && total > 0 ? "Mastered" : mastered + counts.progress + counts.review > 0 ? "In progress" : "Not started";
            return (
              <PopLink
                key={domain.name}
                pop={i}
                href={`/learning-paths?path=${active.id}&domain=${slugify(domain.name)}${showUncovered ? "&uncovered=1" : ""}`}
                className="group relative flex flex-col rounded-card border border-line bg-panel p-5 overflow-hidden transition-all hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="relative flex items-start justify-between gap-3">
                  <span className={`w-10 h-10 shrink-0 rounded-control border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
                    <TopicIcon name={domain.name} />
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <span className="text-[11px] text-ink-muted border border-line bg-panel rounded-full px-2 py-0.5">
                      {topicCountLabel({ topics: total, planned: showUncovered ? planned : 0 })}
                    </span>
                    {counts.review > 0 && (
                      <span className="text-[11px] text-danger border border-danger/30 bg-danger-tint rounded-full px-2 py-0.5">
                        {counts.review} to review
                      </span>
                    )}
                    {m && attemptsOf(m.spec.key).length > 0 && (
                      <span className="text-[11px] text-ink-muted border border-line bg-panel rounded-full px-2 py-0.5">
                        Master best {Math.max(...attemptsOf(m.spec.key).map((r) => pct100(r.score, r.total)))}%
                      </span>
                    )}
                    {m && (
                      <span className="text-[11px] text-ink-muted border border-line bg-panel rounded-full px-2 py-0.5">
                        {m.ready && left ? `Master · ${left.left}/${left.total} left` : "Master soon"}
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="relative mt-6 text-[17px] font-semibold text-ink flex items-center gap-1.5 break-words">
                  {domain.name}
                </h3>
                <p className="relative mt-1.5 text-[13px] leading-relaxed text-ink-muted line-clamp-3">
                  {domain.areas.map((a) => a.name).join(" · ")}
                </p>
                <div className="relative mt-auto pt-5">
                  <div className="flex h-1.5 rounded-full bg-subtle overflow-hidden">
                    <div className="h-full bg-success" style={{ width: `${(mastered / Math.max(1, total)) * 100}%` }} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mt-2 text-[12px]">
                    <span className="text-ink-muted">{mastered} of {total} at 100%{tried > 0 ? ` · ${tried} in progress` : ""}</span>
                    <span className={state === "Mastered" ? "text-success font-medium" : state === "In progress" ? "text-ink" : "text-ink-soft"}>{state}</span>
                  </div>
                </div>
              </PopLink>
            );
          })}
        </div>
      )}

      {/* A domain picked: its learning areas, topics and master test. */}
      {openDomain && (
        <Link
          href={`/learning-paths?path=${active.id}${showUncovered ? "&uncovered=1" : ""}`}
          className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors mb-5"
        >
          ← All {active.label} domains
        </Link>
      )}
      {visibleDomains.filter((d) => openDomain && slugify(d.name) === openDomain).map((domain) => (
        <section key={domain.name} className="mb-12">
          <div className="tile-pop mb-8 flex items-center gap-4">
            <span className={`w-12 h-12 shrink-0 rounded-card border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
              <TopicIcon name={domain.name} className="w-6 h-6" />
            </span>
            <div className="min-w-0">
              <p className={`text-xs font-semibold ${meta.text}`}>{active.label}</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-ink break-words">{domain.name}</h1>
            </div>
          </div>
          {reviewFor(domain.name).length > 0 && <ReviewPanel pathId={active.id} groups={[{ title: `${domain.name} Master`, topics: reviewFor(domain.name) }]} />}

          {domain.areas.map((area) => (
            <div key={area.name} className="mb-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4 border-b border-line pb-2">
                <h4 className={`text-sm font-semibold ${meta.text}`}>{area.name}</h4>
                <span className="text-xs text-ink-muted">
                  {area.notCovered
                    ? `${area.topics.length} planned`
                    : `${area.topics.length + area.extras.filter((l) => getTopicBySlug(l.subject, l.slug)).length} topics`}
                </span>
                {area.notCovered && <NotCoveredBadge />}
              </div>
              {/* Cards in study order, numbered. */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
                {(() => {
                  const extras = area.extras.filter((l) => getTopicBySlug(l.subject, l.slug));
                  const count = area.topics.length + extras.length;
                  return (
                    <>
                {area.topics.map((t, i) => {
                  const step = popIndex + 1;
                  return pathTopicCard(active.id, t, progress, meta, topicLeft, popIndex++, { step, index: i, count });
                })}
                {extras.map((l, j) => {
                  const t = getTopicBySlug(l.subject, l.slug)!;
                  const step = popIndex + 1;
                  return (
                    <TopicCard
                      key={`${l.subject}/${l.slug}`}
                      href={`/topics/${l.subject}/${l.slug}?path=${active.id}`}
                      title={t.title}
                      body={t.description}
                      status="ready"
                      progress={progress.get(`${l.subject}/${l.slug}`)}
                      meta={SUBJECTS[l.subject]}
                      attempts={topicLeft.get(`${l.subject}/${l.slug}`)}
                      pop={popIndex++}
                      seq={{ step, index: area.topics.length + j, count }}
                    />
                  );
                })}
                    </>
                  );
                })()}
              </div>
            </div>
          ))}

          {/* Domain master test */}
          {(() => {
            const m = masters.get(domain.name);
            if (!m) return null;
            return (
              <div className="rounded-card border border-line bg-subtle p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <h4 className="text-ink font-semibold">{domain.name} Master Test</h4>
                  {attemptsOf(m.spec.key).length > 0 && (
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
                      <span className="text-ink-muted">
                        Best{" "}
                        <span className={`font-semibold ${tone(Math.max(...attemptsOf(m.spec.key).map((r) => pct100(r.score, r.total))))}`}>
                          {Math.max(...attemptsOf(m.spec.key).map((r) => pct100(r.score, r.total)))}%
                        </span>
                      </span>
                      {attemptsOf(m.spec.key).slice(0, 3).map((r) => (
                        <span key={r.id} className="text-ink-soft">
                          {new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}{" "}
                          <span className={`font-semibold ${tone(pct100(r.score, r.total))}`}>
                            {r.score}/{r.total}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-ink-muted mt-1">
                    {MASTER_TEST_SIZE} questions across all {m.spec.topics.length} {domain.name} topics.
                    {m.ready && masterLeft.get(m.spec.key) && (
                      <span className="text-ink">
                        {" "}· {masterLeft.get(m.spec.key)!.left} of {masterLeft.get(m.spec.key)!.total} tests left
                      </span>
                    )}
                  </p>
                </div>
                {m.ready ? (
                  <Link
                    href={`/learning-paths/${active.id}/master/${m.spec.domainSlug}`}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-tag text-sm font-medium shrink-0 bg-primary hover:bg-primary-hover text-on-solid transition-colors"
                  >
                    Take master test →
                  </Link>
                ) : (
                  <span className="shrink-0 rounded-full bg-subtle px-5 py-2 text-sm text-ink-muted">Not available yet</span>
                )}
              </div>
            );
          })()}
        </section>
      ))}

    </PageShell>
  );
}

/**
 * Page header: the current learning path as the title, with a menu to switch to the student's other paths.
 * Domain pages hide it and show their own "All … domains" link instead.
 */
function PageShell({
  tabs,
  activeId,
  viewKey,
  hideTabs = false,
  children,
}: {
  tabs: PathTab[];
  activeId: string;
  /** Changes per view so the pop-in plays again when moving between a path and a domain. */
  viewKey?: string;
  hideTabs?: boolean;
  children: React.ReactNode;
}) {
  return (
    // Keyed per view so the cards' pop-in plays again when moving between a path and a domain.
    <div key={viewKey ?? activeId} className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0">
      {!hideTabs && <PathSwitcher tabs={tabs} activeId={activeId} />}
      <div>
        {children}
      </div>
    </div>
  );
}

/** Topics missed in the student's latest master test(s), linked to their lessons. */
function ReviewPanel({ pathId, groups }: { pathId: string; groups: { title: string; topics: ReviewTopic[] }[] }) {
  const count = groups.reduce((n, g) => n + g.topics.length, 0);
  return (
    <section className="mb-8 rounded-card border border-danger/25 bg-danger-tint px-5 py-4">
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <h2 className="text-[15px] font-semibold text-ink">
          To review <span className="text-ink-soft font-normal">· {count} topic{count === 1 ? "" : "s"}</span>
        </h2>
        <p className="text-[12px] text-ink-muted">Missed in your last master test. Get 100% on each topic test to clear it.</p>
      </div>
      <div className="mt-3 space-y-2.5">
        {groups.map((g) => (
          <div key={g.title} className="flex flex-wrap items-center gap-2">
            {groups.length > 1 && <span className="w-full sm:w-40 shrink-0 text-[12px] font-medium text-ink-muted">{g.title}</span>}
            {g.topics.map((t) => (
              <Link
                key={`${t.subject}/${t.slug}`}
                href={`/topics/${t.subject}/${t.slug}?path=${pathId}`}
                className="inline-flex items-center gap-1.5 text-[13px] px-3 py-1 rounded-control border border-danger/30 bg-panel text-ink hover:border-danger/60 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-danger" aria-hidden />
                {t.title}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
