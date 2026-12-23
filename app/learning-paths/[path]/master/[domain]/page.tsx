import type { Metadata } from "next";
import { getAuthUser } from "@/lib/auth";
import { canAccessMasterTest, customPathsForUser } from "@/lib/custom-master-paths";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getMasterSpec, MASTER_TEST_SIZE } from "@/lib/pools/master";
import { SUBJECTS } from "@/lib/subjects";
import PoolTest from "@/components/pool-topic-test";
import TestHeader from "@/components/test-header";
import { masterAttempts } from "@/lib/pools/remaining";

interface Props {
  params: Promise<{ path: string; domain: string }>;
  /** cp = the custom master path the student came from (for the breadcrumb) */
  searchParams: Promise<{ cp?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path, domain } = await params;
  const spec = getMasterSpec(path, domain);
  return { title: spec ? `${spec.domain.name} master test` : "Master test" };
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
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0 space-y-6">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
        <Link href={from ? `/learning-paths?custom=${from.id}` : `/learning-paths?path=${spec.path.id}`} className="hover:text-ink">Learning Paths</Link>
        <span>/</span>
        <span>{from ? from.name : spec.path.label}</span>
        <span>/</span>
        <span aria-current="page" className="text-ink font-semibold">{title}</span>
      </div>
      <TestHeader
        title={title}
        kicker={`Master test · ${spec.path.label}`}
        badge={meta.badge}
        text={meta.text}
        iconName={spec.domain.name}
        chips={[
          `${MASTER_TEST_SIZE} questions`,
          `${spec.topics.length} topics`,
          "New questions each test",
          ...(attempts ? [`${attempts.left} new ${attempts.left === 1 ? "test" : "tests"} left`] : []),
        ]}
      />
      <PoolTest test={{ kind: "master", pathId: spec.path.id, domainSlug: spec.domainSlug, title, customPathId: from?.id }} />
    </div>
  );
}
