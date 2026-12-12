import { createClient } from "@/lib/supabase/server";
import { visiblePathIds } from "@/lib/paths/access";
import { learningPaths, type PathId } from "@/lib/paths/data";
import { redirect } from "next/navigation";
import Link from "next/link";
import { jsTopics, reactTopics, getTopicBySlug, type Subject } from "@/lib/topics/data";
import { getSubjectMeta } from "@/lib/subjects";
import { groupResults } from "@/lib/admin/course-groups";
import Collapsible from "@/components/collapsible";
import ProfileAnalytics from "@/components/profile-analytics";
import TestHistory from "@/components/test-history";
import { reviewList } from "@/lib/pools/review-list";
import { getMasterSpec, masterSpecsForPath, MASTER_TEST_SIZE, type MasterSpec } from "@/lib/pools/master";
import { masterAttempts } from "@/lib/pools/remaining";
import { SUBJECTS } from "@/lib/subjects";
import { canAccessMasterTest, canAccessTopicOrCustom, customPathHasTopic, customPathTopicSections, customPathsForUser, topicTarget } from "@/lib/custom-master-paths";

interface TopicResult {
  id: string;
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  path_id?: string | null;
}

interface MasterResult {
  id: string;
  subject: string;
  variant_index: number;
  score: number;
  total: number;
  created_at: string;
  missed_topics: string[];
  topic_scores?: Record<string, { correct: number; total: number }> | null;
  /** "pathId:domainSlug" for the per-domain master tests; null for the original fixed ones */
  test_key?: string | null;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p === 100) return "text-success";
  if (p >= 80) return "text-warning";
  if (p >= 60) return "text-primary";
  return "text-danger";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function bestScore(results: TopicResult[] | MasterResult[]) {
  if (!results.length) return null;
  return results.reduce((best, r) =>
    pct(r.score, r.total) > pct(best.score, best.total) ? r : best
  );
}

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: topicRows }, { data: masterRows }] = await Promise.all([
    supabase
      .from("topic_test_results")
      // Only what the profile shows — not the stored question responses.
      .select("id, subject, topic_slug, score, total, created_at, path_id")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("master_test_results")
      .select("id, subject, test_key, variant_index, score, total, created_at, missed_topics, topic_scores")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const topicResults: TopicResult[] = topicRows ?? [];
  const masterResults: MasterResult[] = masterRows ?? [];

  // Group topic results by subject + slug (path topics can share a slug with other subjects)
  const topicMap = new Map<string, TopicResult[]>();
  for (const r of topicResults) {
    const key = `${r.subject}/${r.topic_slug}`;
    topicMap.set(key, [...(topicMap.get(key) ?? []), r]);
  }
  // Learning-path topic results (JavaScript / React have their own sections below)
  // Learning path sections for paths the student can see, plus topics they reach through a custom
  // master path (their learning path may be hidden; those topics link inside the custom path).
  const [visible, studentCustomPaths] = await Promise.all([visiblePathIds(user.id), customPathsForUser(user.id)]);
  const customFor = (subject: string, slug: string) => studentCustomPaths.find((c) => customPathHasTopic(c, subject, slug));
  const pathCourses = groupResults(topicResults.filter((r) => r.subject !== "javascript" && r.subject !== "react"))
    .map(({ course, groups }) =>
      visible.has(course.id as PathId)
        ? { course, groups, viaCustom: false }
        : {
            course,
            viaCustom: true,
            groups: groups
              .map((g) => ({ ...g, topics: g.topics.filter(({ topic }) => customFor(topic.subject, topic.slug)) }))
              .filter((g) => g.topics.length > 0),
          }
    )
    .filter(({ groups }) => groups.length > 0);
  const testHref = (courseId: string, viaCustom: boolean, subject: string, slug: string) => {
    const cp = viaCustom ? customFor(subject, slug) : undefined;
    return `/topics/${subject}/${slug}/test?path=${courseId}${cp ? `&cp=${cp.id}` : ""}`;
  };
  const topicLabel = (subject: string, slug: string) => getTopicBySlug(subject as Subject, slug)?.title ?? slug.replace(/-/g, " ");

  // Per-domain master tests (learning paths and custom courses), keyed "pathId:domainSlug".
  const domainMasters = new Map<string, { spec: MasterSpec; attempts: MasterResult[] }>();
  for (const r of masterResults) {
    const [pathId, domainSlug] = (r.test_key ?? "").split(":");
    const spec = pathId && domainSlug ? getMasterSpec(pathId, domainSlug) : null;
    if (!spec) continue;
    const entry = domainMasters.get(spec.key) ?? { spec, attempts: [] };
    entry.attempts.push(r);
    domainMasters.set(spec.key, entry);
  }
  // Every master test of the paths the student can see (as on the Tests page), plus any they've
  // taken through a custom master path whose learning path is hidden from them.
  const domainSpecs = [
    ...learningPaths.filter((p) => visible.has(p.id as PathId)).flatMap((p) => masterSpecsForPath(p.id)),
    ...[...domainMasters.values()].map((m) => m.spec).filter((s) => !visible.has(s.path.id as PathId)),
  ];
  const [domainMasterLeft, accessFlags] = await Promise.all([
    masterAttempts(user.id, domainSpecs),
    Promise.all(domainSpecs.map((sp) => canAccessMasterTest(user.id, sp.path.id, sp.domainSlug))),
  ]);
  // Retake only links to tests the student can still open (path visible or in a custom master path).
  const canRetake = new Set(domainSpecs.filter((_, i) => accessFlags[i]).map((sp) => sp.key));

  // Links must only point at pages the student can open: a student who only has a custom master
  // path can't open JavaScript / React topics outside it (those pages 404 for them).
  const legacyTopics = [
    ...jsTopics.map((t) => ({ subject: "javascript", slug: t.slug })),
    ...reactTopics.map((t) => ({ subject: "react", slug: t.slug })),
  ];
  const [legacyFlags, myCustomPaths] = await Promise.all([
    Promise.all(legacyTopics.map((t) => canAccessTopicOrCustom(user.id, t.subject, t.slug))),
    customPathsForUser(user.id),
  ]);
  const openTopic = new Set(legacyTopics.filter((_, i) => legacyFlags[i]).map((t) => `${t.subject}/${t.slug}`));

  // Topics missed in a domain master test's latest attempt, linked to their lesson pages. When the
  // test is part of one of the student's custom master paths, the link stays inside that path.
  const missedLinks = (spec: MasterSpec, latest: MasterResult) => {
    const scores = latest.topic_scores ?? {};
    const cp = myCustomPaths.find((c) => c.tests.some((t) => t.pathId === spec.path.id && t.domainSlug === spec.domainSlug));
    return spec.topics
      .filter((t) => {
        const sc = scores[t.slug];
        return sc ? sc.correct < sc.total : (latest.missed_topics ?? []).includes(t.slug);
      })
      .map((t) => ({
        key: `${t.subject}/${t.slug}`,
        title: t.title,
        href: `/topics/${t.subject}/${t.slug}?path=${spec.path.id}${cp ? `&cp=${cp.id}` : ""}`,
      }));
  };
  // Grouped by learning path, in the order the paths were first taken (results are newest first).
  const domainMastersByPath = new Map<string, { label: string; text: string; tests: { spec: MasterSpec; attempts: MasterResult[] }[] }>();
  for (const m of domainMasters.values()) {
    const g = domainMastersByPath.get(m.spec.path.id) ?? { label: m.spec.path.label, text: SUBJECTS[m.spec.path.id]?.text ?? "text-ink", tests: [] };
    g.tests.push(m);
    domainMastersByPath.set(m.spec.path.id, g);
  }


  const avatarUrl = user.user_metadata?.avatar_url as string | undefined;
  const fullName = user.user_metadata?.full_name as string | undefined;
  const displayName = fullName || user.email?.split("@")[0] || "User";
  const memberSince = formatDate(user.created_at);

  const jsResults = jsTopics.map((t) => ({
    topic: t,
    attempts: topicMap.get(`javascript/${t.slug}`) ?? [],
  }));
  const reactResults = reactTopics.map((t) => ({
    topic: t,
    attempts: topicMap.get(`react/${t.slug}`) ?? [],
  }));


  // Master tests, compact, for the right column of the analytics block: each skill-area master of
  // the student's paths (the old fixed JS/React/GQ masters are retired; their attempts stay in history).
  type MasterTile = {
    key: string;
    title: string;
    sub: string;
    attempts: MasterResult[];
    href: string | null;
    action: string;
    missed: { key: string; title: string; href: string }[];
  };
  const masterTiles: MasterTile[] = domainSpecs.map((spec) => {
    const attempts = domainMasters.get(spec.key)?.attempts ?? [];
    const left = domainMasterLeft.get(spec.key);
    const open = canRetake.has(spec.key) && !!left && left.left > 0;
    return {
      key: spec.key,
      title: `${spec.domain.name} Master`,
      sub: `${spec.path.label} · ${MASTER_TEST_SIZE} questions`,
      attempts,
      href: open ? `/learning-paths/${spec.path.id}/master/${spec.domainSlug}` : null,
      action: open ? (attempts.length ? "Retake" : "Take test") : canRetake.has(spec.key) ? "All tests used" : "No longer available",
      missed: attempts[0] ? missedLinks(spec, attempts[0]) : [],
    };
  });
  const masterCard = masterTiles.length > 0 && (
    <section className="rounded-[22px] border border-line bg-panel p-6 xl:h-full xl:flex xl:flex-col">
      <h2 className="text-[15px] font-semibold text-ink shrink-0">
        Master tests <span className="text-ink-soft font-normal text-[13px]">· {masterTiles.length}</span>
      </h2>
      <div className="mt-4 space-y-2.5 xl:flex-1 xl:min-h-0 xl:overflow-y-auto xl:-mr-2 xl:pr-2">
        {masterTiles.map((m) => {
          const best = bestScore(m.attempts) as MasterResult | null;
          const bestP = best ? pct(best.score, best.total) : null;
          const last = m.attempts[0];
          return (
            <div key={m.key} className="rounded-[14px] border border-line bg-tint/40 px-3.5 py-3">
              <div className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold text-ink truncate">{m.title}</span>
                  <span className="block text-[11px] text-ink-muted truncate">{m.sub}</span>
                </span>
                {bestP !== null && <span className={`text-[15px] font-bold tabular-nums shrink-0 ${scoreColor(bestP)}`}>{bestP}%</span>}
              </div>
              <div className="mt-2 flex items-center justify-between gap-3 text-[11px]">
                <span className="text-ink-soft whitespace-nowrap">
                  {last
                    ? `${m.attempts.length} attempt${m.attempts.length === 1 ? "" : "s"} · last ${last.score}/${last.total} · ${new Date(last.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
                    : "Not attempted yet"}
                </span>
                {m.href ? (
                  <Link href={m.href} className="shrink-0 whitespace-nowrap font-medium text-primary hover:opacity-80 transition-opacity">
                    {m.action} →
                  </Link>
                ) : (
                  <span className="shrink-0 whitespace-nowrap text-ink-soft">{m.action}</span>
                )}
              </div>
              {m.missed.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {m.missed.map((x) => (
                    <Link
                      key={x.key}
                      href={x.href}
                      className="text-[11px] px-1.5 py-0.5 rounded-control border border-danger/40 bg-danger-tint text-danger hover:border-danger transition-colors"
                    >
                      {x.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0 space-y-10">

      {/* Analytics: stat cards, profile card, weekly activity, score breakdown, paths, recent activity */}
      <ProfileAnalytics
        topicResults={topicResults}
        masterResults={masterResults}
        name={displayName}
        email={user.email}
        avatarUrl={avatarUrl}
        memberSince={memberSince}
        side={masterCard}
      />

      {/* Topics to review — every path the student has worked in (moved here from the dashboard) */}
      {(() => {
        const items = reviewList(topicResults, masterResults, visible);
        return (
          <section className="rounded-[22px] border border-line bg-panel p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[15px] font-semibold text-ink">
                To review {items.length > 0 && <span className="text-ink-soft font-normal text-[13px]">· {items.length}</span>}
              </h2>
              <div className="flex items-center gap-4 text-[12px] text-ink-muted">
                <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-danger" aria-hidden />Missed in a master test or under 80%</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning" aria-hidden />80–99%</span>
              </div>
            </div>
            {items.length === 0 ? (
              <p className="mt-3 text-[13px] text-ink-muted">Nothing to review — every topic you&apos;ve tried is at 100%.</p>
            ) : (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-2">
                {items.map((t) => (
                  <Link
                    key={t.key}
                    href={t.href}
                    className={`flex items-center gap-2.5 rounded-[14px] border px-3.5 py-2.5 transition-colors ${
                      t.urgent ? "border-danger/25 bg-danger-tint hover:border-danger/50" : "border-warning/25 bg-warning-tint hover:border-warning/50"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${t.urgent ? "bg-danger" : "bg-warning"}`} aria-hidden />
                    <span className="min-w-0">
                      <span className="block text-[13px] text-ink truncate">{t.title}</span>
                      <span className="block text-[11px] text-ink-muted truncate">
                        {t.pathLabel} · {t.missed ? "missed in a master test" : "topic test"}
                      </span>
                    </span>
                    <span className={`ml-auto shrink-0 text-[12px] font-semibold tabular-nums ${t.urgent ? "text-danger" : "text-warning"}`}>
                      {t.best !== undefined ? `${t.best}%` : "Retest"}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        );
      })()}

      {/* Topic results — JS */}
      {jsTopics.some((t) => openTopic.has(`javascript/${t.slug}`)) && (
      <section className="rounded-[22px] border border-line bg-panel p-6">
        <div className="flex items-baseline justify-between gap-3 mb-4">
          <h2 className="text-[15px] font-semibold text-ink">JavaScript topics</h2>
          <span className="text-[12px] text-ink-muted">
            {jsResults.filter((r) => r.attempts.length > 0 && openTopic.has(`javascript/${r.topic.slug}`)).length} / {jsTopics.filter((t) => openTopic.has(`javascript/${t.slug}`)).length} attempted
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-2">
          {jsResults.filter(({ topic }) => openTopic.has(`javascript/${topic.slug}`)).map(({ topic, attempts }) => (
            <TopicTile key={topic.slug} title={topic.title} testHref={`/topics/javascript/${topic.slug}/test`} attempts={attempts.length} best={attempts.length ? Math.max(...attempts.map((r) => pct(r.score, r.total))) : null} />
          ))}
        </div>
      </section>
      )}

      {/* Topic results — React */}
      {reactTopics.some((t) => openTopic.has(`react/${t.slug}`)) && (
      <section className="rounded-[22px] border border-line bg-panel p-6">
        <div className="flex items-baseline justify-between gap-3 mb-4">
          <h2 className="text-[15px] font-semibold text-ink">React topics</h2>
          <span className="text-[12px] text-ink-muted">
            {reactResults.filter((r) => r.attempts.length > 0 && openTopic.has(`react/${r.topic.slug}`)).length} / {reactTopics.filter((t) => openTopic.has(`react/${t.slug}`)).length} attempted
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-2">
          {reactResults.filter(({ topic }) => openTopic.has(`react/${topic.slug}`)).map(({ topic, attempts }) => (
            <TopicTile key={topic.slug} title={topic.title} testHref={`/topics/react/${topic.slug}/test`} attempts={attempts.length} best={attempts.length ? Math.max(...attempts.map((r) => pct(r.score, r.total))) : null} />
          ))}
        </div>
      </section>
      )}

      {/* Custom master paths: every topic the student's custom paths cover, attempted or not */}
      {studentCustomPaths.length > 0 && (
        <section className="rounded-[22px] border border-line bg-panel p-6">
          <h2 className="text-[15px] font-semibold text-ink mb-3">Custom master path topics</h2>
          <div className="space-y-4">
            {studentCustomPaths.map((cp) => {
              const sections = customPathTopicSections(cp);
              const all = sections.flatMap(({ spec, areas }) => areas.flatMap((a) => a.topics.map((t) => ({ spec, t, ...topicTarget(spec.path.id, t) }))));
              const attempted = new Set(all.filter((x) => topicMap.has(`${x.subject}/${x.slug}`)).map((x) => `${x.subject}/${x.slug}`)).size;
              const total = new Set(all.map((x) => `${x.subject}/${x.slug}`)).size;
              return (
                <Collapsible
                  key={cp.id}
                  headerClassName="px-1 py-2"
                  title={<span className="text-sm font-semibold text-ink">{cp.name}</span>}
                  meta={<span className="text-xs text-ink-soft">{attempted} / {total} attempted</span>}
                >
                  <div className="space-y-4 pt-1">
                    {sections.map(({ spec, areas }) => (
                      <div key={spec.key}>
                        <p className="text-xs font-semibold text-ink mb-2">
                          {spec.domain.name}{" "}
                          <span className={`font-medium ${SUBJECTS[spec.path.id]?.text ?? "text-ink-muted"}`}>· {spec.path.label}</span>
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-2">
                          {areas.flatMap((a) => a.topics).map((t) => {
                            const { subject, slug } = topicTarget(spec.path.id, t);
                            const attempts = topicMap.get(`${subject}/${slug}`) ?? [];
                            return (
                              <TopicTile
                                key={`${subject}/${slug}`}
                                title={t.title}
                                testHref={`/topics/${subject}/${slug}/test?path=${spec.path.id}&cp=${cp.id}`}
                                attempts={attempts.length}
                                best={attempts.length ? Math.max(...attempts.map((r) => pct(r.score, r.total))) : null}
                              />
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </Collapsible>
              );
            })}
          </div>
        </section>
      )}

      {/* Topic results — learning paths */}
      {pathCourses.length > 0 && (
        <section className="rounded-[22px] border border-line bg-panel p-6">
          <h2 className="text-[15px] font-semibold text-ink mb-3">Learning path topics</h2>
          <div className="space-y-4">
            {pathCourses.map(({ course, groups, viaCustom }) => (
              <Collapsible
                key={course.id}
                defaultOpen
                headerClassName="px-1 py-2"
                title={<span className={`text-sm font-semibold ${course.text}`}>{course.label}</span>}
                meta={<span className="text-xs text-ink-soft">{groups.reduce((n, g) => n + g.topics.length, 0)} attempted</span>}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-2">
                  {groups.flatMap((g) => g.topics).map(({ topic, rows }) => (
                    <TopicTile
                      key={topic.key}
                      title={topicLabel(topic.subject, topic.slug)}
                      testHref={testHref(course.id, viaCustom, topic.subject, topic.slug)}
                      attempts={rows.length}
                      best={Math.max(...rows.map((r) => pct(r.score, r.total)))}
                    />
                  ))}
                </div>
              </Collapsible>
            ))}
          </div>
        </section>
      )}

      {/* Full test history (searchable, 20 at a time) */}
      <TestHistory
        rows={[
          ...topicResults.map((r) => ({
            key: `t-${r.id}`,
            kind: "Topic" as const,
            title: topicLabel(r.subject, r.topic_slug),
            sub: getSubjectMeta(r.subject)?.label ?? r.subject,
            score: r.score,
            total: r.total,
            at: r.created_at,
          })),
          ...masterResults.map((r) => {
            const [pid, d] = (r.test_key ?? "").split(":");
            const spec = pid && d ? getMasterSpec(pid, d) : null;
            return {
              key: `m-${r.id}`,
              kind: "Master" as const,
              title: spec ? `${spec.domain.name} Master` : `${getSubjectMeta(r.subject)?.label ?? r.subject} Master`,
              sub: spec ? spec.path.label : "Master test",
              score: r.score,
              total: r.total,
              at: r.created_at,
            };
          }),
        ].sort((a, b) => (a.at < b.at ? 1 : -1))}
      />
    </div>
  );
}

/** A topic as a slim tile: name and best score on one line, attempts and the test link below, then a score bar. */
function TopicTile({ title, testHref, attempts, best }: { title: string; testHref: string; attempts: number; best: number | null }) {
  const lessonHref = testHref.replace(/\/test(\?|$)/, "$1");
  const tone = best === null ? "" : best === 100 ? "text-success" : best >= 80 ? "text-warning" : "text-danger";
  const bar = best === null ? "" : best === 100 ? "bg-success" : best >= 80 ? "bg-warning" : "bg-danger";
  return (
    <div className="rounded-[14px] border border-line bg-tint/40 px-3.5 pt-2.5 pb-3 hover:border-primary/40 transition-colors">
      <div className="flex items-center justify-between gap-3">
        <Link href={lessonHref} className="min-w-0 truncate text-[13px] font-semibold text-ink hover:text-primary transition-colors">
          {title}
        </Link>
        {best !== null ? (
          <span className={`shrink-0 text-[14px] font-bold tabular-nums ${tone}`}>{best}%</span>
        ) : (
          <span className="shrink-0 text-[12px] text-ink-soft">Not tried</span>
        )}
      </div>
      <div className="mt-0.5 flex items-center justify-between gap-3 text-[11px]">
        <span className="text-ink-muted">{attempts ? `${attempts} attempt${attempts === 1 ? "" : "s"}` : "No attempts yet"}</span>
        <Link href={testHref} className="shrink-0 whitespace-nowrap font-medium text-ink-muted hover:text-primary transition-colors">
          Test →
        </Link>
      </div>
      <div className="mt-2 h-1 rounded-full bg-tint overflow-hidden">
        {best !== null && <div className={`h-full ${bar}`} style={{ width: `${Math.max(best, 4)}%` }} />}
      </div>
    </div>
  );
}
