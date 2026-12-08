import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { learningPaths, type PathTopic } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS, type SubjectMeta } from "@/lib/subjects";
import { NotCoveredBadge } from "@/components/not-covered-notice";
import { hasRealLesson } from "@/lib/lessons";
import { masterSpecsForPath, MASTER_TEST_SIZE } from "@/lib/pools/master";
import { masterPoolCounts } from "@/lib/pools/actions";

interface Props {
  searchParams: Promise<{ path?: string | string[] }>;
}

const DEFAULT_PATH = "ui-engineer";

/** best score % per "subject/slug", from the student's saved topic test results */
type BestScores = Map<string, number>;

function ScoreBadge({ pct }: { pct: number | undefined }) {
  if (pct === undefined) return null;
  const color = pct === 100 ? "text-green-400" : pct >= 80 ? "text-yellow-400" : "text-red-400";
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
}: {
  href: string;
  title: string;
  body: React.ReactNode;
  /** ready = full lesson + tests; lesson = real lesson, placeholder tests; skeleton = placeholders */
  status: "ready" | "lesson" | "skeleton";
  notCovered?: boolean;
  best: number | undefined;
  meta: SubjectMeta;
}) {
  return (
    <Link
      href={href}
      className="bg-gray-900 border border-gray-800 hover:border-gray-600 rounded-xl p-5 transition-all group flex flex-col"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-white font-semibold text-sm group-hover:text-indigo-400 transition-colors">{title}</h4>
        <span className="text-gray-600 group-hover:text-gray-400 transition-colors text-xs">→</span>
      </div>
      <p className="text-gray-400 text-xs leading-relaxed">{body}</p>
      <div className="mt-auto pt-3">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span>Lesson</span>
          <span>·</span>
          <span>Test</span>
          <span className="ml-auto flex items-center gap-2">
            <ScoreBadge pct={best} />
            {status === "ready" ? (
              <span className="text-green-400/80">Ready</span>
            ) : status === "lesson" ? (
              <span className="text-sky-400/80">Lesson ready</span>
            ) : (
              <span className={`${meta.text} opacity-70`}>Skeleton</span>
            )}
          </span>
        </div>
        {notCovered && <p className="mt-2 text-[11px] text-red-400">Not covered in the GQ as yet</p>}
      </div>
    </Link>
  );
}

/** ready = original JS/React topic (lesson + tests); lesson = real lesson only; skeleton = placeholders */
function topicStatus(subject: string, slug: string): "ready" | "lesson" | "skeleton" {
  if (subject === "javascript" || subject === "react") return "ready";
  return hasRealLesson(subject, slug) ? "lesson" : "skeleton";
}

function pathTopicCard(pathId: string, t: PathTopic, best: BestScores, meta: SubjectMeta) {
  const subject = t.link?.subject ?? pathId;
  const slug = t.link?.slug ?? t.slug;
  return (
    <TopicCard
      key={t.slug}
      href={`/topics/${subject}/${slug}`}
      title={t.title}
      body={
        <>
          <span className="text-gray-500 font-semibold">What GQ expects: </span>
          {t.expects}
        </>
      }
      status={topicStatus(subject, slug)}
      notCovered={t.notCovered}
      best={best.get(`${subject}/${slug}`)}
      meta={meta}
    />
  );
}

export default async function LearningPathsPage({ searchParams }: Props) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const requested = (await searchParams).path;
  const active =
    learningPaths.find((p) => p.id === requested) ??
    learningPaths.find((p) => p.id === DEFAULT_PATH) ??
    learningPaths[0];
  const meta = SUBJECTS[active.id];

  // Scores and master pool counts load in parallel.
  const [{ data: results }, masterCounts] = await Promise.all([
    supabase.from("topic_test_results").select("subject, topic_slug, score, total").eq("user_id", user.id),
    masterPoolCounts(active.id),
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

  const statuses = active.topics.map((t) => topicStatus(t.link?.subject ?? active.id, t.link?.slug ?? t.slug));
  const readyCount = statuses.filter((st) => st === "ready").length;
  const lessonCount = statuses.filter((st) => st === "lesson").length;
  const statusParts = [
    readyCount > 0 && `${readyCount} ready with full lessons and tests`,
    lessonCount > 0 && `${lessonCount} with lessons (tests coming)`,
  ].filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-white">GQ Learning Paths</h1>
          <span className="text-xs font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
            Under review
          </span>
        </div>
        <p className="text-gray-400 mt-1 text-sm">
          Every GQ role broken down by skill domain, learning area and topic, with what GQ expects for each topic.
        </p>
      </div>

      {/* Path selector */}
      <div className="flex flex-wrap gap-2 mb-10">
        {learningPaths.map((p) => {
          const m = SUBJECTS[p.id];
          const isActive = p.id === active.id;
          return (
            <Link
              key={p.id}
              href={`/learning-paths?path=${p.id}`}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-colors ${
                isActive
                  ? `${m.badge} text-white`
                  : "border-gray-800 bg-gray-900 text-gray-400 hover:text-white hover:border-gray-600"
              }`}
            >
              {p.label}
              <span className={`text-xs font-semibold ${m.text} ${m.pill} px-2 py-0.5 rounded-full`}>
                {p.topics.length}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Active path header */}
      <div className="mb-6">
        <h2 className={`text-2xl font-bold ${meta.text}`}>{active.label}</h2>
        <p className="text-gray-400 text-sm mt-1">
          <span className="text-gray-500">Contains: </span>
          {active.domains.map((d) => d.name).join(" · ")}
        </p>
      </div>

      {/* Content status notice */}
      <div className="mb-10 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs text-amber-200/80">
        {statusParts.length > 0
          ? `Of ${active.topics.length} topics: ${statusParts.join(", ")}. The rest are skeleton placeholders for now.`
          : "Skeleton only. The topic list is from the GQ Roles Curriculum; lessons and tests are placeholders."}
      </div>

      {/* Skill domain › learning area › topics */}
      {active.domains.map((domain) => (
        <section key={domain.name} className="mb-12">
          <div className={`rounded-xl border px-5 py-3 mb-6 ${meta.badge}`}>
            <h3 className="text-lg font-semibold text-white">{domain.name}</h3>
          </div>

          {domain.areas.map((area) => (
            <div key={area.name} className="mb-8">
              <div className="flex items-center gap-3 mb-4 border-b border-gray-800 pb-2">
                <h4 className={`text-sm font-semibold ${meta.text}`}>{area.name}</h4>
                <span className="text-xs text-gray-500">{area.topics.length} topics</span>
                {area.notCovered && <NotCoveredBadge />}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {area.topics.map((t) => pathTopicCard(active.id, t, best, meta))}
                {area.extras.map((l) => {
                  const t = getTopicBySlug(l.subject, l.slug);
                  if (!t) return null;
                  return (
                    <TopicCard
                      key={`${l.subject}/${l.slug}`}
                      href={`/topics/${l.subject}/${l.slug}`}
                      title={t.title}
                      body={t.description}
                      status="ready"
                      best={best.get(`${l.subject}/${l.slug}`)}
                      meta={SUBJECTS[l.subject]}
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
              <div className="rounded-2xl border border-white/10 bg-gray-800/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-white font-semibold">{domain.name} Master Test</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    {MASTER_TEST_SIZE} questions across all {m.spec.topics.length} {domain.name} topics.
                  </p>
                </div>
                {m.ready ? (
                  <Link
                    href={`/learning-paths/${active.id}/master/${m.spec.domainSlug}`}
                    className="shrink-0 rounded-full bg-orange-400 hover:bg-orange-300 px-5 py-2 text-sm font-semibold text-gray-950 transition-colors"
                  >
                    Take Master Test →
                  </Link>
                ) : (
                  <span className="shrink-0 rounded-full bg-gray-800 px-5 py-2 text-sm text-gray-500">Not available yet</span>
                )}
              </div>
            );
          })()}
        </section>
      ))}

      {/* Master test */}
      {active.id === DEFAULT_PATH ? (
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-semibold mb-1">JavaScript & React Master Tests</h3>
            <p className="text-gray-400 text-sm">
              The existing master tests cover the ready JavaScript and React topics, linked back to the topics to review.
            </p>
          </div>
          <Link
            href="/test"
            className="shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            Go to Tests →
          </Link>
        </div>
      ) : null}
    </div>
  );
}
