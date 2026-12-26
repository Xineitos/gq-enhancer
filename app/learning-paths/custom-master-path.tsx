import Link from "next/link";
import { customPathTopicSections, specsFor, topicTarget, type CustomMasterPath } from "@/lib/custom-master-paths";
import { MASTER_ATTEMPTS, MASTER_TEST_SIZE } from "@/lib/pools/master";
import { masterAttempts, topicAttempts } from "@/lib/pools/remaining";
import { topicProgress } from "@/lib/pools/progress";
import { SUBJECTS } from "@/lib/subjects";
import { createAdminClient } from "@/lib/supabase/admin";
import { TopicCard, topicStatus, topicStateCounts } from "./topic-card";
import { TopicIcon } from "@/components/topic-icon";
import PopLink from "@/components/pop-link";

export type CustomTab = "tests" | "topics";

const scoreTone = (v: number) => (v === 100 ? "text-perfect" : v >= 80 ? "text-success" : v >= 60 ? "text-warning" : "text-danger");

/**
 * A custom master path on the Learning Paths page (the path switcher above shows its name), in two
 * tabs: its master tests as tiles (like the Tests page) and the topics those tests cover, as skill
 * area tiles that open their topic cards. Every link carries ?cp= so the student stays inside the path.
 */
export default async function CustomMasterPathView({
  userId,
  path,
  tab,
  area,
}: {
  userId: string;
  path: CustomMasterPath;
  tab: CustomTab;
  /** "pathId.domainSlug" of the skill area opened on the Topics tab */
  area?: string;
}) {
  const specs = specsFor(path);
  const sections = customPathTopicSections(path);
  const openSection = tab === "topics" ? sections.find((s) => areaId(s.spec) === area) : undefined;
  if (openSection) return <AreaView userId={userId} path={path} section={openSection} />;
  const topicCount = new Set(sections.flatMap((sec) => sec.spec.topics.map((t) => `${t.subject}/${t.slug}`))).size;
  const tabClass = (active: boolean) =>
    `h-8 px-4 inline-flex items-center gap-1.5 rounded-full text-[13px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${
      active ? "bg-panel text-ink font-semibold shadow-sm" : "text-ink-muted hover:text-ink"
    }`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[14px] text-ink-muted break-words">
            {path.description || `A custom master path of ${specs.length} master test${specs.length === 1 ? "" : "s"}, set up by your admin.`}
          </p>
          <p className="text-[12px] text-ink-soft mt-0.5">
            Study the topics, then take the master tests — {MASTER_TEST_SIZE} questions each, attempts shared with the same test on its learning path.
          </p>
        </div>
        <div className="inline-flex rounded-full bg-tint p-0.5" role="tablist">
          <Link href={`/learning-paths?custom=${path.id}`} role="tab" aria-selected={tab === "tests"} className={tabClass(tab === "tests")}>
            Master tests <span className="text-[11px] text-ink-soft font-normal">{specs.length}</span>
          </Link>
          <Link href={`/learning-paths?custom=${path.id}&tab=topics`} role="tab" aria-selected={tab === "topics"} className={tabClass(tab === "topics")}>
            Topics <span className="text-[11px] text-ink-soft font-normal">{topicCount}</span>
          </Link>
        </div>
      </div>

      {tab === "topics" ? <TopicsTab userId={userId} path={path} /> : <MasterTestsTab userId={userId} path={path} />}
    </div>
  );
}

async function MasterTestsTab({ userId, path }: { userId: string; path: CustomMasterPath }) {
  const specs = specsFor(path);
  // Only stocked tests get an entry, so a missing entry means "not available yet".
  const [attempts, { data: results }] = await Promise.all([
    masterAttempts(userId, specs),
    createAdminClient().from("master_test_results").select("test_key, score, total").eq("user_id", userId).not("test_key", "is", null),
  ]);
  const best = new Map<string, number>();
  for (const r of (results ?? []) as { test_key: string; score: number; total: number }[]) {
    const p = Math.round((r.score / r.total) * 100);
    best.set(r.test_key, Math.max(best.get(r.test_key) ?? 0, p));
  }

  if (specs.length === 0) {
    return (
      <div className="rounded-[22px] border border-line bg-panel px-6 py-8 text-center">
        <p className="text-sm font-bold text-ink">No master tests in this path yet</p>
        <p className="text-sm text-ink-muted mt-1">Your admin hasn&apos;t added any master tests to it.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
      {specs.map((spec, i) => {
        const meta = SUBJECTS[spec.path.id];
        const a = attempts.get(spec.key);
        const total = a?.total ?? MASTER_ATTEMPTS;
        const left = a?.left ?? MASTER_ATTEMPTS;
        const b = best.get(spec.key);
        const body = (
          <>
            <div className="relative flex items-start justify-between gap-3">
              <span className={`relative w-11 h-11 shrink-0 rounded-control border inline-flex items-center justify-center ${meta?.badge ?? ""} ${meta?.text ?? ""}`} aria-hidden>
                <TopicIcon name={spec.domain.name} />
                <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-primary text-on-solid text-[10px] font-bold inline-flex items-center justify-center">{i + 1}</span>
              </span>
              <div className="flex flex-wrap justify-end gap-1.5">
                <span className="text-[11px] text-ink-muted border border-line bg-panel rounded-full px-2 py-0.5">{MASTER_TEST_SIZE} questions</span>
                <span className="text-[11px] text-ink-muted border border-line bg-panel rounded-full px-2 py-0.5">{spec.topics.length} topics</span>
                {b !== undefined && <span className={`text-[11px] font-semibold border border-line bg-panel rounded-full px-2 py-0.5 ${scoreTone(b)}`}>Best {b}%</span>}
              </div>
            </div>
            <h3 className="relative mt-5 text-[17px] font-semibold text-ink break-words">{spec.domain.name} Master Test</h3>
            <p className={`relative mt-0.5 text-[12px] font-semibold ${meta?.text ?? "text-ink-muted"}`}>{spec.path.label}</p>
            <p className="relative mt-1.5 text-[13px] leading-relaxed text-ink-muted line-clamp-2">{spec.topics.map((t) => t.title).join(" · ")}</p>
            <div className="relative mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
              {a ? (
                <span className="flex items-center gap-2 text-[12px] text-ink-muted" title="Tests you can still take that are made entirely of questions you haven't seen yet">
                  <span className="flex gap-1" aria-hidden>
                    {Array.from({ length: total }, (_, k) => (
                      <span key={k} className={`w-2 h-2 rounded-full ${k < total - left ? "bg-ink/20" : "bg-primary"}`} />
                    ))}
                  </span>
                  {left} new {left === 1 ? "test" : "tests"} left
                </span>
              ) : (
                <span className="text-[12px] text-ink-soft">Not available yet</span>
              )}
              {a && (
                <span className="inline-flex items-center h-9 px-4 rounded-full bg-primary text-on-solid text-[13px] font-semibold group-hover:bg-primary-hover transition-colors">
                  {left === 0 ? "View results" : b !== undefined ? "Retake" : "Start"}
                </span>
              )}
            </div>
          </>
        );
        const cls = "tile-pop group relative flex flex-col min-h-[230px] rounded-card border border-line bg-panel p-5 overflow-hidden transition-all";
        const delay = { animationDelay: `${i * 70}ms` };
        return a ? (
          <Link
            key={spec.key}
            style={delay}
            href={`/learning-paths/${spec.path.id}/master/${spec.domainSlug}?cp=${path.id}`}
            className={`${cls} hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-sm`}
          >
            {body}
          </Link>
        ) : (
          <div key={spec.key} style={delay} className={`${cls} opacity-70`}>
            {body}
          </div>
        );
      })}
    </div>
  );
}

const areaId = (spec: { path: { id: string }; domainSlug: string }) => `${spec.path.id}.${spec.domainSlug}`;

/**
 * The student's progress per "subject/slug" (the shared rule in lib/pools/progress.ts: missed in a
 * latest master attempt, at 100%, best since the last miss else best ever), and topic tests left.
 */
async function loadTopicProgress(userId: string, path: CustomMasterPath) {
  const sections = customPathTopicSections(path);
  const keys = sections.flatMap((sec) => sec.spec.topics.map((t) => ({ subject: t.subject, slug: t.slug })));
  const db = createAdminClient();
  const [{ data: results }, { data: masters }, attempts] = await Promise.all([
    db.from("topic_test_results").select("subject, topic_slug, score, total, created_at").eq("user_id", userId),
    db.from("master_test_results").select("subject, test_key, created_at, missed_topics, topic_scores").eq("user_id", userId),
    topicAttempts(userId, keys),
  ]);
  const progress = topicProgress(results ?? [], masters ?? []);
  return { progress, attempts };
}

/** Topics tab: one card per skill area (like a learning path's domain cards); a card opens its topics. */
async function TopicsTab({ userId, path }: { userId: string; path: CustomMasterPath }) {
  const sections = customPathTopicSections(path);
  const { progress } = await loadTopicProgress(userId, path);

  if (sections.length === 0) {
    return (
      <div className="rounded-[22px] border border-line bg-panel px-6 py-8 text-center">
        <p className="text-sm font-bold text-ink">No topics yet</p>
        <p className="text-sm text-ink-muted mt-1">Topics appear here once master tests are added to this path.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
      {sections.map(({ spec, areas }, i) => {
        const meta = SUBJECTS[spec.path.id];
        const keys = [...new Set(areas.flatMap((a) => a.topics).map((t) => { const x = topicTarget(spec.path.id, t); return `${x.subject}/${x.slug}`; }))];
        const total = keys.length;
        // Counted with the same rule (and the same topics) as the cards inside the area.
        const counts = topicStateCounts(keys, progress);
        const mastered = counts.done;
        const state = mastered === total && total > 0 ? "Mastered" : counts.progress + counts.review > 0 ? "In progress" : "Not started";
        return (
          <PopLink
            key={spec.key}
            pop={i}
            href={`/learning-paths?custom=${path.id}&tab=topics&domain=${areaId(spec)}`}
            className="group relative flex flex-col rounded-card border border-line bg-panel p-5 overflow-hidden transition-all hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-sm"
          >
            <div className="relative flex items-start justify-between gap-3">
              <span className={`w-10 h-10 shrink-0 rounded-control border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
                <TopicIcon name={spec.domain.name} />
              </span>
              <span className="text-[11px] text-ink-muted border border-line bg-panel rounded-full px-2 py-0.5">{total} topics</span>
            </div>
            <h3 className="relative mt-6 text-[17px] font-semibold text-ink break-words">{spec.domain.name}</h3>
            <p className={`relative mt-0.5 text-[12px] font-semibold ${meta.text}`}>{spec.path.label}</p>
            <p className="relative mt-1.5 text-[13px] leading-relaxed text-ink-muted line-clamp-2">{areas.map((a) => a.name).join(" · ")}</p>
            <div className="relative mt-auto pt-5">
              <div className="flex h-1.5 rounded-full bg-subtle overflow-hidden">
                <div className="h-full bg-success" style={{ width: `${(mastered / Math.max(1, total)) * 100}%` }} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mt-2 text-[12px]">
                <span className="text-ink-muted">
                  {mastered} of {total} at 100%
                  {counts.progress > 0 ? ` · ${counts.progress} in progress` : ""}
                  {counts.review > 0 && <span className="text-danger">{` · ${counts.review} to review`}</span>}
                </span>
                <span className={state === "Mastered" ? "text-success font-medium" : state === "In progress" ? "text-ink" : "text-ink-soft"}>{state}</span>
              </div>
            </div>
          </PopLink>
        );
      })}
    </div>
  );
}

/** One skill area of the custom path, opened from its card: numbered topic cards that pop in, then its master test. */
async function AreaView({
  userId,
  path,
  section,
}: {
  userId: string;
  path: CustomMasterPath;
  section: ReturnType<typeof customPathTopicSections>[number];
}) {
  const { spec, areas } = section;
  const meta = SUBJECTS[spec.path.id];
  const { progress, attempts } = await loadTopicProgress(userId, path);
  let pop = 0;
  return (
    <section>
      <Link href={`/learning-paths?custom=${path.id}&tab=topics`} className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors mb-5 break-words">
        ← All {path.name} areas
      </Link>
      <div className="tile-pop mb-8 flex items-center gap-4">
        <span className={`w-12 h-12 shrink-0 rounded-card border inline-flex items-center justify-center ${meta.badge} ${meta.text}`} aria-hidden>
          <TopicIcon name={spec.domain.name} className="w-6 h-6" />
        </span>
        <div className="min-w-0">
          <p className={`text-xs font-semibold ${meta.text}`}>{spec.path.label}</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink break-words">{spec.domain.name}</h1>
        </div>
      </div>
      {areas.map((area) => (
        <div key={area.name} className="mb-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4 border-b border-line pb-2">
            <h4 className={`text-sm font-semibold ${meta.text}`}>{area.name}</h4>
            <span className="text-xs text-ink-muted">{area.topics.length} topics</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
            {area.topics.map((t, i) => {
              const { subject, slug } = topicTarget(spec.path.id, t);
              return (
                <TopicCard
                  key={`${subject}/${slug}`}
                  pop={pop++}
                  seq={{ step: i + 1, index: i, count: area.topics.length }}
                  href={`/topics/${subject}/${slug}?path=${spec.path.id}&cp=${path.id}`}
                  title={t.title}
                  body={
                    <>
                      <span className="text-ink-muted font-semibold">{spec.path.custom ? "What you'll learn: " : "What GQ expects: "}</span>
                      {t.expects}
                    </>
                  }
                  status={topicStatus(subject, slug)}
                  progress={progress.get(`${subject}/${slug}`)}
                  meta={meta}
                  attempts={attempts.get(`${subject}/${slug}`)}
                />
              );
            })}
          </div>
        </div>
      ))}
      <div className="rounded-[16px] border border-line bg-subtle px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-[13px] text-ink">
          Ready? <span className="text-ink-muted">These topics make up the {spec.domain.name} Master Test.</span>
        </p>
        <Link
          href={`/learning-paths/${spec.path.id}/master/${spec.domainSlug}?cp=${path.id}`}
          className="inline-flex items-center h-9 px-4 rounded-full bg-primary text-on-solid text-[13px] font-semibold hover:bg-primary-hover transition-colors shrink-0"
        >
          Go to master test →
        </Link>
      </div>
    </section>
  );
}
