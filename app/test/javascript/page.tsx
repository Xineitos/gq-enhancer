import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { javascriptMasterTest } from "@/lib/tests/master-javascript";
import MasterTest from "@/components/master-test";

export default async function JavaScriptMasterTestPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
        <Link href="/learning-paths" className="hover:text-gray-300 transition-colors">GQ Learning Paths</Link>
        <span>/</span>
        <span className="text-yellow-400">JavaScript</span>
        <span>/</span>
        <span className="text-gray-400">Master Test</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold mb-4 bg-yellow-400/10 border-yellow-400/20 text-yellow-400">
          JavaScript
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">JavaScript Master Test</h1>
        <p className="text-gray-400 text-sm mb-1">Covers all 12 JavaScript topics</p>
        <p className="text-gray-500 text-xs">
          30 questions · 5 variants · Answer all questions then submit
        </p>
      </div>

      <MasterTest testSet={javascriptMasterTest} />
    </div>
  );
}
