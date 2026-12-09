import { getAuthUser } from "@/lib/auth";
import { canAccessMasterTest, customPathsForUser } from "@/lib/custom-master-paths";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getMasterSpec, MASTER_TEST_SIZE } from "@/lib/pools/master";
import { SUBJECTS } from "@/lib/subjects";
import PoolTest from "@/components/pool-topic-test";
import { masterAttempts } from "@/lib/pools/remaining";

interface Props {
  params: Promise<{ path: string; domain: string }>;
  /** cp = the custom master path the student came from (for the breadcrumb) */
  searchParams: Promise<{ cp?: string }>;
}

export default async function DomainMasterTestPage({ params, searchParams }: Props) {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const [{ path, domain }, { cp }] = await Promise.all([params, searchParams]);
  const spec = getMasterSpec(path, domain);
  if (!spec || !(await canAccessMasterTest(user.id, spec.path.id, spec.domainSlug))) notFound();
  // Came from a custom master path that includes this test: link back to it instead of the source path.
  const from = cp
    ? (await customPathsForUser(user.id)).find(
        (p) => p.id === cp && p.tests.some((t) => t.pathId === spec.path.id && t.domainSlug === spec.domainSlug)
      )
    : undefined;
  const meta = SUBJECTS[spec.path.id];
  const title = `${spec.domain.name} Master Test`;
  const attempts = (await masterAttempts(user.id, [spec])).get(spec.key);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-xs text-ink-muted mb-8">
        <Link href={from ? `/learning-paths?custom=${from.id}` : `/learning-paths?path=${spec.path.id}`} className="hover:text-ink">Learning Paths</Link>
        <span>/</span>
        <span className={from ? "text-ink" : meta.text}>{from ? from.name : spec.path.label}</span>
        <span>/</span>
        <span className="text-ink-muted">{title}</span>
      </div>
      <div className="mb-10">
        <div className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${meta.badge} ${meta.text}`}>
          {spec.path.label}
        </div>
        <h1 className="text-3xl font-bold text-ink mb-2">{title}</h1>
        <p className="text-ink-muted text-xs">
          {MASTER_TEST_SIZE} questions across all {spec.topics.length} {spec.domain.name} topics · Answer all questions then submit · New questions each test
          {attempts && ` · ${attempts.left} of ${attempts.total} tests left`}
        </p>
      </div>
      <PoolTest test={{ kind: "master", pathId: spec.path.id, domainSlug: spec.domainSlug, title, customPathId: from?.id }} />
    </div>
  );
}
