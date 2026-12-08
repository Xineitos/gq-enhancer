import { getAuthUser } from "@/lib/auth";
import { canAccessSubject } from "@/lib/paths/access";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { combinedMasterTest } from "@/lib/tests/master-combined";
import MasterTest from "@/components/master-test";

export default async function CombinedMasterTestPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");
  // Only while a visible learning path includes these topics.
  if (!((await canAccessSubject(user.id, "javascript")) && (await canAccessSubject(user.id, "react")))) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-ink-muted mb-8">
        <Link href="/learning-paths" className="hover:text-ink transition-colors">GQ Learning Paths</Link>
        <span>/</span>
        <span className="text-purple-700 dark:text-purple-300">Master Test</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold mb-4 bg-purple-50 dark:bg-purple-400/10 border-purple-200 dark:border-purple-400/25 text-purple-700 dark:text-purple-300">
          JavaScript + React
        </div>
        <h1 className="text-3xl font-bold text-ink mb-2">Full GQ Master Test</h1>
        <p className="text-ink-muted text-sm mb-1">Covers all 24 topics — JavaScript and React</p>
        <p className="text-ink-muted text-xs">
          40 questions · 5 variants · Answer all questions then submit
        </p>
      </div>

      <MasterTest testSet={combinedMasterTest} />
    </div>
  );
}
