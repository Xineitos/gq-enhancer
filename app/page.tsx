import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

const jsTopics = ["Async/Promises", "Classes", "Destructuring", "Error Handling", "Execution Flow", "Generators", "Map/Set", "Modules", "Spread/Rest", "Syntax", "Tagged Templates", "WeakMap/WeakSet"];
const reactTopics = ["Component Identity", "Rendering", "Custom Hooks", "Event Handling", "useCallback", "Error Boundaries", "Suspense", "useEffect", "Functional State", "Key Remounting", "Effect Order", "Context/Providers"];

const steps = [
  { step: "01", title: "Read the Lesson", desc: "MDN-informed, topic-by-topic lessons covering everything tested on the GQ." },
  { step: "02", title: "Practice", desc: "Short practice questions to confirm you understood the lesson before moving on." },
  { step: "03", title: "Topic Test", desc: "Scored MCQ test with code-based and theory questions. Wrong answers map back to review topics." },
  { step: "04", title: "Master Test", desc: "Full GQ-style test combining all topics. Results reveal your exact weak spots." },
];

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/dashboard");

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-8">
          UI Engineer GQ Prep
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5 leading-tight tracking-tight">
          Master React & JavaScript.<br />
          <span className="text-indigo-400">Ace the GQ.</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
          Structured lessons, practice questions, and GQ-style tests across every React and JavaScript topic on the UI Engineer assessment.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3.5 rounded-xl text-base transition-colors"
        >
          Start Preparing
          <span aria-hidden>→</span>
        </Link>
      </section>

      {/* Topics covered */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">Every topic on the GQ, covered</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-xs font-semibold text-yellow-400 uppercase tracking-wider mb-4">JavaScript</h3>
            <div className="flex flex-wrap gap-2">
              {jsTopics.map((t) => (
                <span key={t} className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-4">React</h3>
            <div className="flex flex-wrap gap-2">
              {reactTopics.map((t) => (
                <span key={t} className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-xl font-semibold text-white mb-8 text-center">How it works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map(({ step, title, desc }) => (
            <div key={step} className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <div className="text-indigo-400 font-mono text-xs font-bold mb-3">{step}</div>
              <h3 className="text-white font-semibold text-sm mb-2">{title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
