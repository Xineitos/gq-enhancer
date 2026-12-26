import type { Metadata } from "next";
import { isSuperAdmin, requireAdminPage } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { notFound } from "next/navigation";
import Link from "next/link";
import UserActions from "./user-actions";
import PathAccess from "./path-access";
import ToReviewCard, { CompletedCard } from "@/components/to-review-card";
import { completedList, reviewList } from "@/lib/pools/review-list";
import { pathIcon } from "@/components/topic-icon";
import { SUBJECTS } from "@/lib/subjects";
import { learningPaths } from "@/lib/paths/data";
import { getPathSettings, getUserPathOverrides, visiblePathIds, type PathAccessMode } from "@/lib/paths/access";
import { listCustomMasterPaths, specsFor } from "@/lib/custom-master-paths";
import MasterHistory from "./master-history";
import CustomPathProgress from "./custom-path-progress";
import { getMasterSpec } from "@/lib/pools/master";
import TopicHistory, { type HistoryCourse } from "./topic-history";
import TopicProgress from "./topic-progress";
import { allTopicAttempts } from "@/lib/pools/remaining";
import { groupResults } from "@/lib/admin/course-groups";
import { fetchAll } from "@/lib/supabase/fetch-all";
import StudentPool from "./student-pool";
import { Suspense } from "react";
import { PoolLayoutSkeleton } from "@/components/admin/pool-skeletons";
import { getArchived } from "@/lib/admin/archived";
import { duplicatesOf } from "@/lib/admin/duplicate-of";
import DuplicateNote from "./duplicate-note";
import FoundationProfileView from "./foundation-profile";
import { foundationProfile } from "@/lib/admin/foundation";
import { reviewsFor, summarize } from "@/lib/admin/reviews";
import { isAdminRole } from "@/lib/roles";

export const metadata: Metadata = { title: "Student · Admin" };


interface Props {
  params: Promise<{ userId: string }>;
  searchParams: Promise<{ test?: string; tab?: string; subject?: string; topic?: string; path?: string; master?: string; cp?: string }>;
}

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

function scoreColor(p: number) {
  if (p === 100) return "text-perfect";
  if (p >= 80) return "text-success";
  if (p >= 60) return "text-warning";
  return "text-danger";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function AdminUserDetailPage({ params, searchParams }: Props) {
  await requireAdminPage();
  const { userId } = await params;
  const { test: openTest, tab, subject: poolSubject, topic: poolTopic, path: poolPath, master: poolMaster, cp: poolCp } = await searchParams;
  const showPool = tab === "pool";
  // Foundation profile (and the feedback reviews behind it) is superadmin-only (role 2).
  const superAdmin = await isSuperAdmin();
  const showProfile = tab === "profile" && superAdmin;
  const supabase = createAdminClient();
  // Started now so it runs alongside the queries below.
  const duplicatesFound = duplicatesOf(userId);

  const [
    { data: { user }, error: userError },
    { data: topicRows, error: topicError },
    { data: masterRows, error: masterError },
    testsLeft,
    pathSettings,
    pathOverrides,
    customPathList,
    visible,
    archivedList,
    { data: profileRow },
  ] = await Promise.all([
    supabase.auth.admin.getUserById(userId),
    // Paged (fetchAll): PostgREST returns at most 1000 rows per request. id breaks created_at ties so
    // pages never overlap or skip a row.
    fetchAll((from, to) =>
      supabase.from("topic_test_results").select("*").eq("user_id", userId).order("created_at", { ascending: false }).order("id").range(from, to)
    ),
    fetchAll((from, to) =>
      supabase.from("master_test_results").select("*").eq("user_id", userId).order("created_at", { ascending: false }).order("id").range(from, to)
    ),
    // Tests left per topic (pool usage) — only needed on the overview tab.
    showPool || showProfile ? Promise.resolve(new Map()) : allTopicAttempts(userId),
    getPathSettings(),
    getUserPathOverrides(userId),
    listCustomMasterPaths(),
    visiblePathIds(userId),
    getArchived(),
    supabase.from("profiles").select("role").eq("id", userId).maybeSingle(),
  ]);
  const archivedAt = archivedList.at.get(userId) ?? null;
  // Likely duplicate accounts (an archived student isn't flagged: archiving is how the pair is settled).
  const duplicates = archivedAt ? [] : await duplicatesFound;
  const isAdminUser = isAdminRole(profileRow?.role);
  const customPathRows = customPathList.paths.map((c) => ({
    id: c.id,
    name: c.name,
    tests: specsFor(c).length,
    assigned: customPathList.students.get(c.id)?.includes(userId) ?? false,
  }));
  const pathAccessRows = learningPaths.map((p) => {
    const o = pathOverrides.get(p.id);
    return {
      id: p.id,
      label: p.label,
      text: SUBJECTS[p.id].text,
      badge: SUBJECTS[p.id].badge,
      icon: pathIcon(p.id, p.label),
      globalEnabled: pathSettings.get(p.id) ?? true,
      mode: (o === undefined ? "default" : o ? "show" : "hide") as PathAccessMode,
    };
  });

  if (userError || !user) notFound();

  const topicResults = topicRows ?? [];
  const masterResults = masterRows ?? [];
  // Test activity for each master attempt ("Details"): read from its session (migration 022).
  // Before that migration runs the column doesn't exist; the query errors and Details says so.
  const masterSessionIds = [...masterResults, ...topicResults].map((r) => r.session_id as string | null).filter((x): x is string => !!x);
  const activityBySession = new Map<string, unknown>();
  let activityTracked = true;
  if (masterSessionIds.length) {
    const { data: actRows, error: actErr } = await supabase
      .from("topic_test_sessions")
      .select("id, activity, started_at, submitted_at")
      .in("id", masterSessionIds);
    if (actErr) activityTracked = false;
    // started/submitted ride along with the activity so Details can show the time spent on the test.
    for (const a of actRows ?? [])
      activityBySession.set(a.id as string, { ...((a.activity as object) ?? {}), startedAt: a.started_at, submittedAt: a.submitted_at });
  }
  const queryError = topicError?.message ?? masterError?.message ?? null;

  const allScores = [...topicResults, ...masterResults].map((r) => pct(r.score, r.total));
  const avg = allScores.length > 0 ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : null;
  const best = allScores.length > 0 ? Math.max(...allScores) : null;

  const history: HistoryCourse[] = groupResults(topicResults).map((c) => ({
    id: c.course.id,
    label: c.course.label,
    text: c.course.text,
    groups: c.groups.map((g) => ({
      name: g.group.name,
      text: g.group.text,
      topics: g.topics.map((t) => ({
        key: t.topic.key,
        title: t.topic.title,
        rows: t.rows.map((r) => ({ ...r, activity: (r.session_id && activityBySession.get(r.session_id)) || null })),
      })),
    })),
  }));

  const displayName = (user.user_metadata?.full_name as string | undefined) ?? user.email ?? userId;
  const reviewLookup = showProfile ? await reviewsFor(userId, displayName) : null;

  const initials = displayName
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w: string) => w[0]?.toUpperCase())
    .join("");

  return (
    <div className={`${showPool ? "max-w-[1960px]" : "max-w-[1720px]"} mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0 space-y-6`}>
      {/* Back to the list (the admin tabs show where you are) */}
      <Link href={isAdminUser ? "/admin/admins" : "/admin/users"} className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted hover:text-ink transition-colors">
        <span aria-hidden>←</span> {isAdminUser ? "Admins" : "Students"}
      </Link>

      {/* Student card: who they are, actions, and path access (opens a row of path pills, like the
          learning-path switcher) */}
      <section className="rounded-[22px] border border-line bg-panel p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full bg-primary text-on-solid text-[18px] font-bold inline-flex items-center justify-center ring-4 ring-tint">
              {initials}
            </span>
            <div className="min-w-0">
              {/* Phones: long names and emails wrap rather than run off the card. */}
              <h1 className="text-[20px] sm:text-[22px] font-bold text-ink [overflow-wrap:anywhere] sm:truncate" title={displayName}>{displayName}</h1>
              <p className="text-[13px] text-ink-muted [overflow-wrap:anywhere] sm:truncate" title={`${user.email} · joined ${formatDate(user.created_at)}`}>
                {user.email} · joined {formatDate(user.created_at)}
              </p>
            </div>
          </div>
          <UserActions userId={userId} archived={!!archivedAt} isAdmin={isAdminUser} />
        </div>
        {archivedAt && (
          <p className="mt-4 rounded-control border border-line bg-subtle px-4 py-2.5 text-[13px] text-ink-muted">
            <span className="font-semibold text-ink">Archived {formatDate(archivedAt)}.</span> Hidden from the Students list, Overview and
            Needs attention. Their account and results are kept; restore them to bring them back.
          </p>
        )}
        {duplicates.length > 0 && (
          <DuplicateNote
            self={{ id: userId, tests: topicResults.length + masterResults.length, admin: isAdminUser, createdAt: user.created_at }}
            others={duplicates}
          />
        )}
        <div className="mt-5 pt-4 border-t border-line">
          <PathAccess userId={userId} paths={pathAccessRows} customPaths={customPathRows} />
        </div>
      </section>


      {/* Tabs */}
      <div className="flex gap-6 border-b border-line">
        {[
          { key: "overview", label: "Overview", href: `/admin/users/${userId}` },
          ...(superAdmin ? [{ key: "profile", label: "Foundation profile", href: `/admin/users/${userId}?tab=profile` }] : []),
          { key: "pool", label: "Question Pool", href: `/admin/users/${userId}?tab=pool` },
        ].map((t) => {
          const active = t.key === (showPool ? "pool" : showProfile ? "profile" : "overview");
          return (
            <Link
              key={t.key}
              href={t.href}
              className={`pb-3 -mb-px border-b-2 text-sm font-medium transition-colors outline-none focus-visible:text-ink ${
                active ? "border-primary/30 text-ink" : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </div>

      {showPool ? (
        <div className="animate-panel-in">
          <Suspense key="pool-tab" fallback={<PoolLayoutSkeleton />}>
            <StudentPool userId={userId} subject={poolSubject} topic={poolTopic} path={poolPath} master={poolMaster} cp={poolCp} />
          </Suspense>
        </div>
      ) : showProfile ? (
        <FoundationProfileView
          profile={foundationProfile(topicResults, masterResults, visible)}
          name={displayName}
          initials={initials}
          email={user.email ?? ""}
          joined={formatDate(user.created_at)}
          userId={userId}
          lookup={reviewLookup!}
          reviews={reviewLookup && reviewLookup.reviews.length ? summarize(reviewLookup.reviews) : null}
        />
      ) : (
      <>

      {/* Debug: query error */}
      {queryError && (
        <div className="bg-danger-tint border border-danger/40 rounded-card px-4 py-3 text-sm text-danger">
          Query error: {queryError}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
        {[
          { label: "Topic tests", value: topicResults.length || "—" },
          { label: "Master tests", value: masterResults.length || "—" },
          { label: "Average score", value: avg !== null ? `${avg}%` : "—", p: avg },
          { label: "Best score", value: best !== null ? `${best}%` : "—", p: best },
        ].map((s) => (
          <div key={s.label} className="bg-panel border border-line rounded-[22px] p-4 sm:p-5">
            <p className="text-xs font-medium text-ink-muted">{s.label}</p>
            <p className={`text-[24px] leading-[1.25] font-semibold mt-1 ${s.p != null ? scoreColor(s.p) : "text-ink"}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Topics to review — every path the student can see (same card as their profile) */}
      <ToReviewCard items={reviewList(topicResults, masterResults, visible)} emptyText="Nothing to review — every topic they've tried is at 100%." admin />
      <CompletedCard items={completedList(topicResults, masterResults, visible)} />

      {/* Custom master paths assigned to this student */}
      <CustomPathProgress
        userId={userId}
        paths={customPathList.paths.filter((c) => customPathList.students.get(c.id)?.includes(userId))}
        masterResults={masterResults}
        topicResults={topicResults}
      />

      {/* Master test history */}
      <MasterHistory
        openId={openTest}
        results={masterResults.map((r) => {
          // Domain master tests are keyed "pathId:domainSlug" — name them after the domain and path.
          const [pathId, domainSlug] = ((r.test_key as string | null) ?? "").split(":");
          const spec = pathId && domainSlug ? getMasterSpec(pathId, domainSlug) : null;
          const activity = (r.session_id && activityBySession.get(r.session_id)) || null;
          return spec ? { ...r, activity, label: `${spec.domain.name} Master · ${spec.path.label}` } : { ...r, activity };
        })}
        activityTracked={activityTracked}
      />

      {/* Topic progress: course → group → topic */}
      <TopicProgress
        userId={userId}
        results={topicResults}
        masterResults={masterResults}
        testsLeft={testsLeft}
        masterPaths={masterResults.flatMap((r) => (r.test_key ? [r.test_key.split(":")[0]] : []))}
      />

      {/* Full history */}
      <TopicHistory courses={history} activityTracked={activityTracked} openId={openTest} />
      </>
      )}
    </div>
  );
}
