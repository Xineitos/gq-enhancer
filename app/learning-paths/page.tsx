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
import { hasRealLesson } from "@/lib/lessons";
import { masterSpecsForPath, MASTER_TEST_SIZE } from "@/lib/pools/master";
import ShowUncoveredToggle from "@/components/show-uncovered-toggle";
import { topicAttempts, masterAttempts, masterPoolSizes, type Attempts } from "@/lib/pools/remaining";
import { customPathsForUser, type CustomMasterPath } from "@/lib/custom-master-paths";
import CustomMasterPathView from "./custom-master-path";

interface Props {
  /** custom = id of a custom master path to show instead of a learning path */
  searchParams: Promise<{ path?: string | string[]; uncovered?: string; custom?: string }>;
}

const DEFAULT_PATH = "ui-engineer";

/** best score % per "subject/slug", from the student's saved topic test results */
type BestScores = Map<string, number>;

function ScoreBadge({ pct }: { pct: number | undefined }) {
  if (pct === undefined) return null;
  const color = pct === 100 ? "text-success" : pct >= 80 ? "text-warning" : "text-danger";
  return <span className={`text-xs font-semibold ${color}`}>Best {pct}%</span>;
}

function TopicCard({
  href,
  title,
  body,
  status,
  notCovered,
  best,
  meta,
  attempts,
}: {
  href: string;
  title: string;
  body: React.ReactNode;
  /** ready = full lesson + tests; lesson = real lesson, placeholder tests; skeleton = placeholders */
  status: "ready" | "lesson" | "skeleton";
  notCovered?: boolean;
  best: number | undefined;
  meta: SubjectMeta;
  /** Topic tests left for this student (from pool usage) */
  attempts?: Attempts;
}) {
  return (
    <Link
      href={href}
      className="bg-panel border border-line hover:border-primary/40 rounded-card p-5 transition-all group flex flex-col"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-ink font-semibold text-sm group-hover:text-primary transition-colors">{title}</h4>
        <span className="text-ink-soft group-hover:text-ink-muted transition-colors text-xs">→</span>
      </div>
      <p className="text-ink-muted text-xs leading-relaxed">{body}</p>
      <div className="mt-auto pt-3">
        <div className="flex items-center gap-3 text-xs text-ink-muted">
          <span>Lesson</span>
          <span>·</span>
          <span>Test</span>
          <span className="ml-auto flex items-center gap-2">
            {attempts && (
              <span className={attempts.left === 0 ? "text-ink-soft" : "text-ink-muted"}>
                {attempts.left} of {attempts.total} tests left
              </span>
            )}
            <ScoreBadge pct={best} />
            {status === "ready" ? (
              <span className="text-success">Ready</span>
            ) : status === "lesson" ? (
              <span className="text-sky-700 dark:text-sky-300">Lesson ready</span>
            ) : (
              <span className={`${meta.text} opacity-70`}>Skeleton</span>
            )}
          </span>
        </div>
        {notCovered && <p className="mt-2 text-[11px] text-danger">Not covered in the GQ as yet</p>}
      </div>
    </Link>
  );
}

/** ready = the topic has its lesson and topic test; skeleton = placeholders for now */
function topicStatus(subject: string, slug: string): "ready" | "lesson" | "skeleton" {
  if (subject === "javascript" || subject === "react") return "ready";
  return hasRealLesson(subject, slug) ? "ready" : "skeleton";
}

function pathTopicCard(pathId: string, t: PathTopic, best: BestScores, meta: SubjectMeta, attempts: Map<string, Attempts>) {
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
      best={best.get(`${subject}/${slug}`)}
      meta={meta}
      attempts={attempts.get(`${subject}/${slug}`)}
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
  // Only the paths an admin has made available to this student, plus their custom master paths.
  const [visible, customPaths] = await Promise.all([visiblePathIds(user.id), customPathsForUser(user.id)]);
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
  const activeCustom =
    customPaths.find((c) => c.id === sp.custom) ?? (paths.length === 0 ? customPaths[0] : undefined);
  if (activeCustom) {
    return (
      <PageShell paths={paths} customPaths={customPaths} activeId={activeCustom.id} showUncovered={showUncovered}>
        <CustomMasterPathView userId={user.id} path={activeCustom} />
      </PageShell>
    );
  }

  const active =
    paths.find((p) => p.id === requested) ??
    paths.find((p) => p.id === DEFAULT_PATH) ??
    paths[0];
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
  const visibleTopics = active.topics.filter((t) => showUncovered || !t.notCovered);
  const hiddenCount = active.topics.filter((t) => t.notCovered).length;

  // Scores, master pool counts and tests left (from pool usage) load in parallel.
  const pathTopicKeys = [
    ...active.topics.filter((t) => !t.notCovered).map((t) => ({ subject: t.link?.subject ?? active.id, slug: t.link?.slug ?? t.slug })),
    ...active.domains.flatMap((d) => d.areas.flatMap((a) => a.extras.map((e) => ({ subject: e.subject, slug: e.slug })))),
  ];
  const [{ data: results }, masterCounts, topicLeft, masterLeft] = await Promise.all([
    supabase.from("topic_test_results").select("subject, topic_slug, score, total").eq("user_id", user.id),
    masterPoolSizes(user.id, active.id),
    topicAttempts(user.id, pathTopicKeys),
    masterAttempts(user.id, masterSpecsForPath(active.id)),
  ]);
  const best: BestScores = new Map();
  for (const r of results ?? []) {
    const key = `${r.subject}/${r.topic_slug}`;
    const pct = Math.round((r.score / r.total) * 100);
    if (pct > (best.get(key) ?? -1)) best.set(key, pct);
  }

  // Domain master tests: ready once every topic has enough master questions for 3 tests.
  const masters = new Map(
    masterSpecsForPath(active.id).map((spec) => [
      spec.domain.name,
      { spec, ready: spec.topics.every((t) => (masterCounts[`${t.subject}/${t.slug}`] ?? 0) >= t.quota * 3) },
    ])
  );

  const statuses = visibleTopics.map((t) => topicStatus(t.link?.subject ?? active.id, t.link?.slug ?? t.slug));
  const readyCount = statuses.filter((st) => st === "ready").length;
  const lessonCount = statuses.filter((st) => st === "lesson").length;
  const statusParts = [
    readyCount > 0 && `${readyCount} ready with lessons and tests`,
    lessonCount > 0 && `${lessonCount} with lessons (tests coming)`,
  ].filter(Boolean);

  return (
    <PageShell paths={paths} customPaths={customPaths} activeId={active.id} showUncovered={showUncovered}>
      {/* Active path header */}
      <div className="mb-6">
        <h2 className={`text-2xl font-bold ${meta.text}`}>{active.label}</h2>
        <p className="text-ink-muted text-sm mt-1">
          <span className="text-ink-muted">Contains: </span>
          {visibleDomains.map((d) => d.name).join(" · ")}
        </p>
        <div className="mt-3">
          {!active.custom && <ShowUncoveredToggle hiddenCount={hiddenCount} />}
        </div>
      </div>

      {/* Content status notice */}
      <div className="mb-10 rounded-card border border-warning/40 bg-warning-tint px-4 py-3 text-xs text-warning">
        {active.custom
          ? "Custom course (not part of the GQ). Every topic has a lesson and a topic test, and each skill area has a master test."
          : statusParts.length > 0
          ? `Of ${visibleTopics.length} topics: ${statusParts.join(", ")}. The rest are skeleton placeholders for now.`
          : "Skeleton only. The topic list is from the GQ Roles Curriculum; lessons and tests are placeholders."}
      </div>

      {/* Skill domain › learning area › topics */}
      {visibleDomains.map((domain) => (
        <section key={domain.name} className="mb-12">
          <div className={`rounded-card border px-5 py-3 mb-6 ${meta.badge}`}>
            <h3 className="text-lg font-semibold text-ink">{domain.name}</h3>
          </div>

          {domain.areas.map((area) => (
            <div key={area.name} className="mb-8">
              <div className="flex items-center gap-3 mb-4 border-b border-line pb-2">
                <h4 className={`text-sm font-semibold ${meta.text}`}>{area.name}</h4>
                <span className="text-xs text-ink-muted">{area.topics.length} topics</span>
                {area.notCovered && <NotCoveredBadge />}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {area.topics.map((t) => pathTopicCard(active.id, t, best, meta, topicLeft))}
                {area.extras.map((l) => {
                  const t = getTopicBySlug(l.subject, l.slug);
                  if (!t) return null;
                  return (
                    <TopicCard
                      key={`${l.subject}/${l.slug}`}
                      href={`/topics/${l.subject}/${l.slug}?path=${active.id}`}
                      title={t.title}
                      body={t.description}
                      status="ready"
                      best={best.get(`${l.subject}/${l.slug}`)}
                      meta={SUBJECTS[l.subject]}
                      attempts={topicLeft.get(`${l.subject}/${l.slug}`)}
                    />
                  );
                })}
              </div>
            </div>
          ))}

          {/* Domain master test */}
          {(() => {
            const m = masters.get(domain.name);
            if (!m) return null;
            return (
              <div className="rounded-card border border-line bg-subtle p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-ink font-semibold">{domain.name} Master Test</h4>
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
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-tag text-sm font-[550] shrink-0 bg-primary hover:bg-primary-hover text-on-solid transition-colors"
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

/** Page header plus the selector: learning paths, then the student's custom master paths. */
function PageShell({
  paths,
  customPaths,
  activeId,
  showUncovered,
  children,
}: {
  paths: typeof learningPaths;
  customPaths: CustomMasterPath[];
  activeId: string;
  showUncovered: boolean;
  children: React.ReactNode;
}) {
  const tab = (isActive: boolean) =>
    `flex items-center gap-2 px-3.5 py-2 rounded-control border text-sm transition-colors ${
      isActive
        ? "border-primary/30 bg-tint-active text-primary font-[550]"
        : "border-line bg-panel text-ink-muted font-medium hover:text-ink hover:border-primary/40"
    }`;
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-ink">Learning Paths</h1>
          <span className="text-xs font-semibold text-warning bg-warning-tint border border-warning/40 px-2.5 py-0.5 rounded-full">
            Under review
          </span>
        </div>
        <p className="text-ink-muted mt-1 text-sm">
          GQ role paths and our own courses, broken down by skill domain, learning area and topic.
        </p>
      </div>

      {/* Path selector */}
      <div className="flex flex-wrap gap-2 mb-10">
        {paths.map((p) => {
          const m = SUBJECTS[p.id];
          return (
            <Link key={p.id} href={`/learning-paths?path=${p.id}${showUncovered ? "&uncovered=1" : ""}`} className={tab(p.id === activeId)}>
              {p.label}
              <span className={`text-xs font-semibold ${m.text} ${m.pill} px-2 py-0.5 rounded-full`}>
                {showUncovered ? p.topics.length : p.topics.filter((t) => !t.notCovered).length}
              </span>
            </Link>
          );
        })}
        {customPaths.map((c) => (
          <Link key={c.id} href={`/learning-paths?custom=${c.id}`} className={tab(c.id === activeId)}>
            {c.name}
            <span className="text-xs font-semibold text-primary bg-tint px-2 py-0.5 rounded-full" title="Master tests">
              {c.tests.length} {c.tests.length === 1 ? "test" : "tests"}
            </span>
          </Link>
        ))}
      </div>

      {children}
    </div>
  );
}
