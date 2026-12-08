import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

const jsTopics = ["Async/Promises", "Classes", "Destructuring", "Error Handling", "Execution Flow", "Generators", "Map/Set", "Modules", "Spread/Rest", "Syntax", "Tagged Templates", "WeakMap/WeakSet"];
const reactTopics = ["Component Identity", "Rendering", "Custom Hooks", "Event Handling", "useCallback", "Error Boundaries", "Suspense", "useEffect", "Functional State", "Key Remounting", "Effect Order", "Context/Providers"];

const steps = [
  { step: "01", title: "Read the lesson", desc: "MDN-informed, topic-by-topic lessons covering everything tested on the GQ." },
  { step: "02", title: "Topic test", desc: "Scored MCQ test with code-based and theory questions. Wrong answers map back to review topics." },
  { step: "03", title: "Master test", desc: "Full GQ-style test combining all topics. Results reveal your exact weak spots." },
];

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/dashboard");

  return (
    <div className="min-h-screen bg-ground">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-tint-active rounded-full px-3 py-1 eyebrow !text-primary mb-6">
          UI Engineer GQ Prep
        </div>
        <h1 className="text-3xl font-bold text-ink mb-4">
          Master React & JavaScript.<br />
          <span className="text-primary">Ace the GQ.</span>
        </h1>
        <p className="text-sm text-ink-muted max-w-xl mx-auto mb-8 leading-relaxed">
          Structured lessons and GQ-style tests across every React and JavaScript topic on the UI Engineer assessment.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-solid font-[550] px-5 h-11 rounded-tag text-sm transition-colors"
        >
          Start preparing
          <span aria-hidden>→</span>
        </Link>
      </section>

      {/* Topics covered */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-xl font-semibold text-ink mb-6 text-center">Every topic on the GQ, covered</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-panel border border-line rounded-card p-6">
            <h3 className="text-xs font-semibold text-warning uppercase tracking-wider mb-4">JavaScript</h3>
            <div className="flex flex-wrap gap-2">
              {jsTopics.map((t) => (
                <span key={t} className="bg-tint text-primary text-[13px] font-semibold px-2.5 py-1 rounded-tag">{t}</span>
              ))}
            </div>
          </div>
          <div className="bg-panel border border-line rounded-card p-6">
            <h3 className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 uppercase tracking-wider mb-4">React</h3>
            <div className="flex flex-wrap gap-2">
              {reactTopics.map((t) => (
                <span key={t} className="bg-tint text-primary text-[13px] font-semibold px-2.5 py-1 rounded-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-xl font-semibold text-ink mb-8 text-center">How it works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map(({ step, title, desc }) => (
            <div key={step} className="bg-panel border border-line rounded-card p-5">
              <div className="text-primary font-mono text-xs font-bold mb-3">{step}</div>
              <h3 className="text-ink font-semibold text-sm mb-2">{title}</h3>
              <p className="text-ink-muted text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
