import { getAuthUser } from "@/lib/auth";
import { canAccessSubject } from "@/lib/paths/access";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { reactMasterTest } from "@/lib/tests/master-react";
import MasterTest from "@/components/master-test";

export default async function ReactMasterTestPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");
  // Only while a visible learning path includes these topics.
  if (!(await canAccessSubject(user.id, "react"))) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-ink-muted mb-8">
        <Link href="/learning-paths" className="hover:text-ink transition-colors">GQ Learning Paths</Link>
        <span>/</span>
        <span className="text-cyan-700 dark:text-cyan-300">React</span>
        <span>/</span>
        <span className="text-ink-muted">Master Test</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold mb-4 bg-cyan-50 dark:bg-cyan-400/10 border-cyan-200 dark:border-cyan-400/25 text-cyan-700 dark:text-cyan-300">
          React
        </div>
        <h1 className="text-3xl font-bold text-ink mb-2">React Master Test</h1>
        <p className="text-ink-muted text-sm mb-1">Covers all 12 React topics</p>
        <p className="text-ink-muted text-xs">
          30 questions · 5 variants · Answer all questions then submit
        </p>
      </div>

      <MasterTest testSet={reactMasterTest} />
    </div>
  );
}
