import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getMasterSpec, MASTER_TEST_SIZE } from "@/lib/pools/master";
import { SUBJECTS } from "@/lib/subjects";
import PoolTest from "@/components/pool-topic-test";
import { masterAttempts } from "@/lib/pools/remaining";

interface Props {
  params: Promise<{ path: string; domain: string }>;
}

export default async function DomainMasterTestPage({ params }: Props) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { path, domain } = await params;
  const spec = getMasterSpec(path, domain);
  if (!spec) notFound();
  const meta = SUBJECTS[spec.path.id];
  const title = `${spec.domain.name} Master Test`;
  const attempts = (await masterAttempts(user.id, [spec])).get(spec.key);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
        <Link href={`/learning-paths?path=${spec.path.id}`} className="hover:text-gray-300">GQ Learning Paths</Link>
        <span>/</span>
        <span className={meta.text}>{spec.path.label}</span>
        <span>/</span>
        <span className="text-gray-400">{title}</span>
      </div>
      <div className="mb-10">
        <div className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${meta.badge} ${meta.text}`}>
          {spec.path.label}
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
        <p className="text-gray-500 text-xs">
          {MASTER_TEST_SIZE} questions across all {spec.topics.length} {spec.domain.name} topics · Answer all questions then submit · New questions each test
          {attempts && ` · ${attempts.left} of ${attempts.total} tests left`}
        </p>
      </div>
      <PoolTest test={{ kind: "master", pathId: spec.path.id, domainSlug: spec.domainSlug, title }} />
    </div>
  );
}
