import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/lib/auth";
import { learningPaths } from "@/lib/paths/data";
import { getPathSettings } from "@/lib/paths/access";
import { GQ_MEANING } from "@/components/gq-term";

const FEATURES = [
  {
    title: "Bite-size parts",
    desc: "Every concept is split into small steps, one idea at a time, with the code lines it's about lit up.",
    icon: "M4 6h7M4 12h7M4 18h7M15 6h5M15 12h5M15 18h5",
  },
  {
    title: "Walk me through it",
    desc: "Step through the code line by line and watch the call stack, queues and output change.",
    icon: "M5 4l12 8-12 8zM19 5v14",
  },
  {
    title: "Real-life examples",
    desc: "Each idea starts as an everyday story, then the same story in code, so it sticks.",
    icon: "M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  },
  {
    title: "Challenge me",
    desc: "Fix short buggy snippets right in the browser. Your output has to match to pass.",
    icon: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  },
  {
    title: "Quick checks and daily review",
    desc: "Five questions per concept, and the ones you miss come back on a spaced-repetition schedule.",
    icon: "M4 12.5l4.5 4.5L20 5.5",
  },
  {
    title: "Topic and master tests",
    desc: "Scored tests for every topic, then a full master test that shows exactly where you're weak.",
    icon: "M7 3h10v18H7zM10 8h4M10 12h4M10 16h2",
  },
];

const STEPS = [
  { n: "1", title: "Learn", desc: "Read each concept in bite-size parts, with examples and a walkthrough when you need it." },
  { n: "2", title: "Practise", desc: "Quick checks after every concept, challenges to fix, and a daily review of what you missed." },
  { n: "3", title: "Test", desc: "Take the topic test, then the master test. Wrong answers link straight back to the lesson." },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

/** A small, static picture of a lesson in the step-rail layout. */
function LessonPreview() {
  const parts = ["Calls it again", "Not a reload", "Every line", "Reconciliation", "Nothing visible"];
  return (
    <div className="relative">
      <div className="absolute -inset-3 sm:-inset-6 rounded-[36px] bg-gradient-to-br from-ink/[0.06] to-transparent blur-2xl" aria-hidden />
      <div className="relative rounded-[26px] border border-line bg-panel shadow-xl overflow-hidden" aria-hidden>
        <div className="flex items-center gap-1.5 px-4 sm:px-5 h-11 border-b border-line bg-subtle">
          <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
          <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
          <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
          <span className="ml-3 min-w-0 truncate text-[12px] text-ink-muted">React · JSX &amp; Rendering · concept 2 of 7</span>
        </div>
        {/* Phones: the parts rail sits above the reading side, as in a real lesson; side by side from sm. */}
        <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)]">
          <div className="p-4 border-b sm:border-b-0 sm:border-r border-line">
            <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">In this concept</p>
            {parts.map((p, i) => (
              <div key={p} className={`flex items-start gap-2.5 rounded-control px-2 py-1.5 ${i === 2 ? "bg-subtle ring-1 ring-line" : ""}`}>
                <span
                  className={`mt-px w-[18px] h-[18px] shrink-0 rounded-full text-[9.5px] font-semibold inline-flex items-center justify-center ${
                    i < 2 ? "bg-ink/10 text-ink" : i === 2 ? "bg-primary text-on-solid" : "border border-line text-ink-soft"
                  }`}
                >
                  {i < 2 ? "✓" : i + 1}
                </span>
                <span className="min-w-0">
                  <span className={`block text-[12px] leading-snug ${i === 2 ? "font-semibold text-ink" : i < 2 ? "text-ink-muted" : "text-ink-soft"}`}>{p}</span>
                  {i < 2 && (
                    <span className="block mt-0.5 text-[10.5px] leading-snug text-ink">
                      {i === 0 ? "A re-render is React calling your function again." : "It isn't a page reload or a redraw."}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
          <div className="p-4 sm:p-6 flex flex-col min-w-0">
            <h3 className="text-[17px] font-semibold leading-snug text-ink">Every line of the body runs again</h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-ink">
              Variables are <strong className="font-semibold">recalculated</strong>, JSX is <strong className="font-semibold">re-evaluated</strong>, and{" "}
              <span className="rounded-[5px] bg-ink/10 px-1">event handlers</span> are recreated as new functions.
            </p>
            <div className="mt-4 rounded-control border border-line bg-subtle p-3 overflow-x-auto font-mono text-[11.5px] leading-relaxed text-ink-muted">
              <div><span className="text-ink-soft">1</span>&nbsp; function Counter() {"{"}</div>
              <div className="-mx-3 px-3 bg-primary/10 text-ink" style={{ boxShadow: "inset 3px 0 0 var(--color-primary)" }}>
                <span className="text-ink-soft">2</span>&nbsp;&nbsp;&nbsp; const doubled = count * 2;
              </div>
              <div className="-mx-3 px-3 bg-primary/10 text-ink" style={{ boxShadow: "inset 3px 0 0 var(--color-primary)" }}>
                <span className="text-ink-soft">3</span>&nbsp;&nbsp;&nbsp; const onClick = () =&gt; …;
              </div>
              <div><span className="text-ink-soft">4</span>&nbsp; {"}"}</div>
            </div>
            <div className="mt-5 flex items-center justify-between gap-2">
              <span className="h-8 px-3.5 rounded-full border border-line text-[12px] font-medium text-ink inline-flex items-center">← Back</span>
              <span className="text-[11px] text-ink-soft">3 of 5</span>
              <span className="h-8 px-4 rounded-full bg-primary text-on-solid text-[12px] font-semibold inline-flex items-center">Next →</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const user = await getAuthUser();
  if (user) redirect("/dashboard");

  // Only the courses switched on in Admin → Manage paths.
  const settings = await getPathSettings();
  const courses = learningPaths.filter((p) => settings.get(p.id) ?? true);
  const lessons = courses.reduce((n, p) => n + p.topics.length, 0);

  return (
    <div className="bg-ground">
      {/* Hero */}
      <section className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center">
          <div className="min-w-0">
            <p className="eyebrow mb-5">Code Prep</p>
            <h1 className="text-[36px] sm:text-[54px] leading-[1.04] font-bold tracking-tight text-ink break-words">
              Learn it in bite-size steps.
              <br />
              <span className="text-ink-muted">Prove it in the test.</span>
            </h1>
            <p className="mt-6 text-[16px] sm:text-[17px] leading-relaxed text-ink-muted max-w-[56ch]">
              Lessons, practice and scored tests for {courses.length} engineering and delivery courses, from JavaScript and React to Java, .NET,
              data engineering, testing and project management.
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-ink-muted max-w-[56ch]">
              The learning paths prepare you for the{" "}
              <abbr title={GQ_MEANING} className="no-underline cursor-help border-b border-dotted border-current">
                GQ
              </abbr>
              : the skills assessment used for roles such as Java Engineer, Data Engineer or UI Engineer.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary hover:bg-primary-hover text-on-solid text-[15px] font-semibold transition-colors"
              >
                Sign in <span aria-hidden>→</span>
              </Link>
              <a
                href="#courses"
                className="inline-flex items-center h-12 px-6 rounded-full border border-line text-[15px] font-medium text-ink hover:bg-subtle transition-colors"
              >
                See the courses
              </a>
            </div>
            <dl className="mt-12 grid grid-cols-2 max-w-xs gap-6">
              {[
                [courses.length, "courses"],
                [lessons, "topics"],
              ].map(([n, label]) => (
                <div key={label as string}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-[28px] font-bold tracking-tight text-ink tabular-nums">{n}</dd>
                  <dd className="text-[13px] text-ink-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <LessonPreview />
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-line">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">How you learn</p>
            <h2 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-ink">Built so reading never feels like a chore</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-card border border-line bg-panel p-6">
                <span className="w-10 h-10 rounded-control border border-line bg-subtle text-ink inline-flex items-center justify-center">
                  <Icon d={f.icon} />
                </span>
                <h3 className="mt-5 text-[16px] font-semibold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="border-t border-line scroll-mt-16">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow mb-3">Courses</p>
              <h2 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-ink">Pick a path and follow it start to finish</h2>
            </div>
            <p className="text-[14px] text-ink-muted">{courses.length} courses · {lessons} topics</p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {courses.map((p) => (
              <div key={p.id} className="rounded-card border border-line bg-panel p-5 flex flex-col">
                <h3 className="text-[15px] font-semibold leading-snug text-ink break-words">{p.label}</h3>
                <p className="mt-1 text-[13px] text-ink-muted">
                  {p.topics.length} topics{p.domains.length > 1 ? ` · ${p.domains.length} areas` : ""}
                </p>
                <p className="mt-3 text-[12.5px] leading-relaxed text-ink-soft line-clamp-2">
                  {p.topics.slice(0, 4).map((t) => t.title).join(" · ")}
                  {p.topics.length > 4 ? " …" : ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-line">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="eyebrow mb-3">How it works</p>
          <div className="grid gap-4 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-card border border-line bg-panel p-6">
                <span className="w-9 h-9 rounded-full bg-primary text-on-solid text-[14px] font-bold inline-flex items-center justify-center">{s.n}</span>
                <h3 className="mt-5 text-[18px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 rounded-[26px] border border-line bg-panel p-6 sm:p-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="text-[24px] font-bold tracking-tight text-ink">Ready when you are</h2>
              <p className="mt-1 text-[15px] text-ink-muted">Sign in to pick up where you left off.</p>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary hover:bg-primary-hover text-on-solid text-[15px] font-semibold transition-colors"
            >
              Sign in <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
