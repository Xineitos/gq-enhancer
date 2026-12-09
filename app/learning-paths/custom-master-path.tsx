import Link from "next/link";
import { specsFor, type CustomMasterPath } from "@/lib/custom-master-paths";
import { MASTER_TEST_SIZE } from "@/lib/pools/master";
import { masterAttempts } from "@/lib/pools/remaining";
import { SUBJECTS } from "@/lib/subjects";

/** A custom master path on the Learning Paths page: its master tests, each one a normal master test. */
export default async function CustomMasterPathView({ userId, path }: { userId: string; path: CustomMasterPath }) {
  const specs = specsFor(path);
  // Only stocked tests get an entry, so a missing entry means "not available yet".
  const attempts = await masterAttempts(userId, specs);

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-ink">{path.name}</h2>
        <p className="text-ink-muted text-sm mt-1">
          {path.description || `A custom master path of ${specs.length} master test${specs.length === 1 ? "" : "s"}.`}
        </p>
      </div>

      <div className="mb-10 rounded-card border border-line bg-tint px-4 py-3 text-xs text-ink-muted">
        Custom master path set up by your admin. Each test is the regular master test for that skill area: {MASTER_TEST_SIZE}{" "}
        questions per attempt, with new questions each time. Attempts are shared with the same test on its learning path.
      </div>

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
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-tag text-sm font-[550] shrink-0 bg-primary hover:bg-primary-hover text-on-solid transition-colors"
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
