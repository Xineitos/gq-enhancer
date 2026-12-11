import Link from "next/link";
import { customPathTopicSections, specsFor, topicTarget, type CustomMasterPath } from "@/lib/custom-master-paths";
import { MASTER_TEST_SIZE } from "@/lib/pools/master";
import { masterAttempts, topicAttempts } from "@/lib/pools/remaining";
import { SUBJECTS } from "@/lib/subjects";
import { createAdminClient } from "@/lib/supabase/admin";
import { TopicCard, topicStatus, type BestScores } from "./topic-card";

export type CustomTab = "tests" | "topics";

/**
 * A custom master path on the Learning Paths page, in two tabs: its master tests (each one a normal
 * master test) and the topics those tests cover (lessons and topic tests), laid out like a learning
 * path. Every link carries ?cp= so the student stays inside the custom path.
 */
export default async function CustomMasterPathView({ userId, path, tab }: { userId: string; path: CustomMasterPath; tab: CustomTab }) {
  const specs = specsFor(path);
  const sections = customPathTopicSections(path);
  const topicCount = new Set(sections.flatMap((sec) => sec.spec.topics.map((t) => `${t.subject}/${t.slug}`))).size;
  const tabClass = (active: boolean) =>
    `px-4 py-2.5 text-sm border-b-2 -mb-px transition-colors ${
      active ? "border-primary text-primary font-medium" : "border-transparent text-ink-muted hover:text-ink"
    }`;

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-ink">{path.name}</h2>
        <p className="text-ink-muted text-sm mt-1">
          {path.description || `A custom master path of ${specs.length} master test${specs.length === 1 ? "" : "s"}.`}
        </p>
      </div>

      <div className="mb-10 rounded-card border border-line bg-tint px-4 py-3 text-xs text-ink-muted">
        Custom master path set up by your admin. Study each topic in the Topics tab, then take the master tests. Each master
        test is the regular one for that skill area: {MASTER_TEST_SIZE} questions per attempt, new questions each time, and
        attempts shared with the same test on its learning path.
      </div>

      <div className="flex gap-2 border-b border-line mb-8" role="tablist">
        <Link href={`/learning-paths?custom=${path.id}`} role="tab" aria-selected={tab === "tests"} className={tabClass(tab === "tests")}>
          Master tests <span className="text-xs text-ink-muted ml-1">{specs.length}</span>
        </Link>
        <Link href={`/learning-paths?custom=${path.id}&tab=topics`} role="tab" aria-selected={tab === "topics"} className={tabClass(tab === "topics")}>
          Topics <span className="text-xs text-ink-muted ml-1">{topicCount}</span>
        </Link>
      </div>

      {tab === "topics" ? (
        <TopicsTab userId={userId} path={path} />
      ) : (
        <MasterTestsTab userId={userId} path={path} />
      )}
    </>
  );
}

async function MasterTestsTab({ userId, path }: { userId: string; path: CustomMasterPath }) {
  const specs = specsFor(path);
  // Only stocked tests get an entry, so a missing entry means "not available yet".
  const attempts = await masterAttempts(userId, specs);
  return (
    <>
      {specs.length === 0 ? (
        <div className="bg-tint rounded-tag px-6 py-8 text-center">
          <p className="text-sm font-bold text-ink">No master tests in this path yet</p>
          <p className="text-sm text-ink-muted mt-1">Your admin hasn&apos;t added any master tests to it.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {specs.map((spec, i) => {
            const meta = SUBJECTS[spec.path.id];
            const a = attempts.get(spec.key);
            return (
              <div
                key={spec.key}
                className="rounded-card border border-line bg-panel p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-tint text-primary text-xs font-semibold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-ink font-semibold">{spec.domain.name} Master Test</h3>
                    <p className="text-xs text-ink-muted mt-1">
                      <span className={`font-semibold ${meta?.text ?? ""}`}>{spec.path.label}</span>
                      {" · "}
                      {MASTER_TEST_SIZE} questions across {spec.topics.length} topics
                      {a && (
                        <span className={a.left === 0 ? "text-ink-soft" : "text-ink"}>
                          {" · "}
                          {a.left} of {a.total} tests left
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                {a ? (
                  <Link
                    href={`/learning-paths/${spec.path.id}/master/${spec.domainSlug}?cp=${path.id}`}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-tag text-sm font-medium shrink-0 bg-primary hover:bg-primary-hover text-on-solid transition-colors"
                  >
                    Take master test →
                  </Link>
                ) : (
                  <span className="shrink-0 rounded-full bg-subtle px-5 py-2 text-sm text-ink-muted">Not available yet</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

async function TopicsTab({ userId, path }: { userId: string; path: CustomMasterPath }) {
  const sections = customPathTopicSections(path);
  const keys = sections.flatMap((sec) => sec.spec.topics.map((t) => ({ subject: t.subject, slug: t.slug })));
  const [{ data: results }, attempts] = await Promise.all([
    createAdminClient().from("topic_test_results").select("subject, topic_slug, score, total").eq("user_id", userId),
    topicAttempts(userId, keys),
  ]);
  const best: BestScores = new Map();
  for (const r of results ?? []) {
    const key = `${r.subject}/${r.topic_slug}`;
    const pct = Math.round((r.score / r.total) * 100);
    if (pct > (best.get(key) ?? -1)) best.set(key, pct);
  }

  if (sections.length === 0) {
    return (
      <div className="bg-tint rounded-tag px-6 py-8 text-center">
        <p className="text-sm font-bold text-ink">No topics yet</p>
        <p className="text-sm text-ink-muted mt-1">Topics appear here once master tests are added to this path.</p>
      </div>
    );
  }

  return (
    <>
      {sections.map(({ spec, areas }) => {
        const meta = SUBJECTS[spec.path.id];
        return (
          <section key={spec.key} className="mb-12">
            <div className={`rounded-card border px-5 py-3 mb-6 flex flex-wrap items-center justify-between gap-2 ${meta.badge}`}>
              <h3 className="text-lg font-semibold text-ink">{spec.domain.name}</h3>
              <span className={`text-xs font-semibold ${meta.text}`}>{spec.path.label}</span>
            </div>
            {areas.map((area) => (
              <div key={area.name} className="mb-8">
                <div className="flex items-center gap-3 mb-4 border-b border-line pb-2">
                  <h4 className={`text-sm font-semibold ${meta.text}`}>{area.name}</h4>
                  <span className="text-xs text-ink-muted">{area.topics.length} topics</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {area.topics.map((t) => {
                    const { subject, slug } = topicTarget(spec.path.id, t);
                    return (
                      <TopicCard
                        key={t.slug}
                        href={`/topics/${subject}/${slug}?path=${spec.path.id}&cp=${path.id}`}
                        title={t.title}
                        body={
                          <>
                            <span className="text-ink-muted font-semibold">{spec.path.custom ? "What you'll learn: " : "What GQ expects: "}</span>
                            {t.expects}
                          </>
                        }
                        status={topicStatus(subject, slug)}
                        best={best.get(`${subject}/${slug}`)}
                        meta={meta}
                        attempts={attempts.get(`${subject}/${slug}`)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="rounded-card border border-line bg-subtle p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-ink">
                Ready? <span className="text-ink-muted">These topics make up the {spec.domain.name} Master Test.</span>
              </p>
              <Link
                href={`/learning-paths/${spec.path.id}/master/${spec.domainSlug}?cp=${path.id}`}
                className="text-sm font-medium text-primary hover:underline shrink-0"
              >
                Go to master test →
              </Link>
            </div>
          </section>
        );
      })}
    </>
  );
}
