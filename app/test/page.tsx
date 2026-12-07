import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function TestsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const tests = [
    {
      href: "/test/javascript",
      label: "JavaScript Master Test",
      description: "30 questions spanning all 12 JavaScript topics. Rotates through 5 variants — a new one each attempt.",
      detail: "async/await · classes · destructuring · generators · modules · and more",
      color: "text-yellow-400",
      border: "border-yellow-500/20 hover:border-yellow-500/40",
      bg: "bg-yellow-500/5",
      badge: "bg-yellow-400/10 border-yellow-400/20 text-yellow-400",
      questions: 30,
    },
    {
      href: "/test/react",
      label: "React Master Test",
      description: "30 questions spanning all 12 React topics. Rotates through 5 variants — a new one each attempt.",
      detail: "hooks · rendering · context · suspense · error boundaries · and more",
      color: "text-cyan-400",
      border: "border-cyan-500/20 hover:border-cyan-500/40",
      bg: "bg-cyan-500/5",
      badge: "bg-cyan-400/10 border-cyan-400/20 text-cyan-400",
      questions: 30,
    },
    {
      href: "/test/master",
      label: "Full GQ Master Test",
      description: "40 questions covering all 24 topics — JavaScript and React combined. The closest thing to the real GQ.",
      detail: "All JS topics + all React topics · mixed · 5 variants",
      color: "text-purple-400",
      border: "border-purple-500/20 hover:border-purple-500/40",
      bg: "bg-purple-500/5",
      badge: "bg-purple-400/10 border-purple-400/20 text-purple-400",
      questions: 40,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Master Tests</h1>
        <p className="text-gray-400 text-sm">
          Full-length tests that span entire subjects. Each attempt rotates to the next of 5 variants — answers and explanations revealed after submission.
        </p>
      </div>

      <div className="space-y-4">
        {tests.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className={`block rounded-2xl border p-6 transition-all ${t.border} ${t.bg}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${t.badge}`}>
                    {t.questions} questions
                  </span>
                  <span className="text-xs text-gray-600">5 variants</span>
                </div>
                <h2 className={`text-lg font-bold mb-1 ${t.color}`}>{t.label}</h2>
                <p className="text-sm text-gray-300 mb-2">{t.description}</p>
                <p className="text-xs text-gray-600">{t.detail}</p>
              </div>
              <span className={`text-xl flex-shrink-0 mt-1 ${t.color}`}>→</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-gray-800">
        <p className="text-xs text-gray-600 mb-3">Want to review a specific topic first?</p>
        <Link
          href="/learning-paths"
          className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          ← Back to GQ Learning Paths
        </Link>
      </div>
    </div>
  );
}
