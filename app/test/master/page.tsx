import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { combinedMasterTest } from "@/lib/tests/master-combined";
import MasterTest from "@/components/master-test";

export default async function CombinedMasterTestPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
        <Link href="/learning-paths" className="hover:text-gray-300 transition-colors">GQ Learning Paths</Link>
        <span>/</span>
        <span className="text-purple-400">Master Test</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold mb-4 bg-purple-400/10 border-purple-400/20 text-purple-400">
          JavaScript + React
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Full GQ Master Test</h1>
        <p className="text-gray-400 text-sm mb-1">Covers all 24 topics — JavaScript and React</p>
        <p className="text-gray-500 text-xs">
          40 questions · 5 variants · Answer all questions then submit
        </p>
      </div>

      <MasterTest testSet={combinedMasterTest} />
    </div>
  );
}
