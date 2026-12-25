import { Archivo, Archivo_Black, Lora } from "next/font/google";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/lib/auth";
import { learningPaths } from "@/lib/paths/data";
import { getPathSettings } from "@/lib/paths/access";
import { GQ_MEANING } from "@/components/gq-term";
import { HalftoneFooter } from "@/components/halftone-footer";
import HeroStage from "@/components/hero-stage";
import LanguagesSection from "@/components/languages-section";
import PixelSections from "@/components/pixel-sections";
import StepsSkyline from "@/components/steps-skyline";
import { LANDING_SECTIONS } from "@/lib/landing-sections";
import { MASTER_TEST_SIZE } from "@/lib/pools/master";

// Landing page fonts: heavy Archivo Black headlines, Lora italic beside them, Archivo for everything else.
// Loaded here, not in the layout, so no other page downloads them.
const archivo = Archivo({ subsets: ["latin"] });
const archivoBlack = Archivo_Black({ subsets: ["latin"], weight: "400" });
const lora = Lora({ subsets: ["latin"], style: "italic" });
// Set on <html> so the top bar, which is outside this page, uses them too.
const FONTS = `html{--font-archivo:${archivo.style.fontFamily};--font-archivo-black:${archivoBlack.style.fontFamily};--font-lora:${lora.style.fontFamily}}`;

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

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default async function HomePage() {
  const user = await getAuthUser();
  if (user) redirect("/dashboard");

  // Only the courses switched on in Admin → Manage paths.
  const settings = await getPathSettings();
  const courses = learningPaths.filter((p) => settings.get(p.id) ?? true);
  const lessons = courses.reduce((n, p) => n + p.topics.length, 0);

  const hero = (
    // Beside each other on large screens, so the whole demo shows without scrolling. The extra space at the
    // bottom on phones and small tablets keeps the demo clear of the floating dock.
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-[104px] md:py-10 lg:py-8 grid gap-7 md:gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10 xl:gap-14">
      <div className="min-w-0">
        <h1 className="text-[36px] sm:text-[52px] lg:text-[clamp(36px,min(4.5vw,8.5svh),76px)] leading-[1.03] headline text-ink text-balance">
          Learn it in <span className="whitespace-nowrap">bite-size</span> steps.
        </h1>
        {/* The subtitle, about 60% of the title's size. */}
        <p className="mt-2 sm:mt-3 text-[24px] sm:text-[32px] lg:text-[clamp(24px,min(2.7vw,5.1svh),46px)] leading-[1.15] headline text-ink-muted">
          <em>Prove it in the test.</em>
        </p>
        <p className="mt-4 lg:mt-6 text-[16px] xl:text-[17px] leading-relaxed text-ink-muted max-w-[60ch]">
          Lessons, practice and scored tests for {courses.length} engineering and delivery courses, from JavaScript and React to Java, .NET,
          data engineering, testing and project management.
        </p>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-muted max-w-[68ch]">
          The learning paths prepare you for the{" "}
          <abbr title={GQ_MEANING} className="no-underline cursor-help border-b border-dotted border-current">
            GQ
          </abbr>
          : the skills assessment used for roles such as Java Engineer, Data Engineer or UI Engineer.
        </p>
        <div className="mt-6 lg:mt-7 flex flex-wrap items-center gap-3">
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
        <p className="mt-3 text-[13px] text-ink-muted tabular-nums">{courses.length} courses · {lessons} topics</p>
      </div>
      <div className="min-w-0">
        <HeroStage />
      </div>
    </div>
  );

  const features = (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
      <div className="max-w-2xl">
        <p className="eyebrow kicker mb-3">How you learn</p>
        <h2 className="text-balance text-[30px] sm:text-[40px] leading-[1.1] headline text-ink">Built so reading <em>never feels like a chore</em></h2>
      </div>
      <div className="mt-12 lg:mt-16 grid gap-4 lg:gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex flex-col rounded-card border border-line bg-panel p-6 min-h-[220px] lg:min-h-[320px] lg:p-8">
            <span className="w-10 h-10 lg:w-12 lg:h-12 shrink-0 rounded-control border border-line bg-subtle text-ink inline-flex items-center justify-center">
              <Icon d={f.icon} />
            </span>
            <h3 className="mt-auto pt-8 text-[18px] lg:text-[20px] font-semibold text-ink">{f.title}</h3>
            <p className="mt-2 text-[14px] lg:text-[15px] leading-relaxed text-ink-muted">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const courseList = (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="eyebrow kicker mb-3">Courses</p>
          <h2 className="text-[26px] sm:text-[30px] leading-[1.15] headline text-ink">Pick a path <em>and follow it start to finish</em></h2>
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
  );

  // The three steps, each with a real figure.
  const steps = [
    {
      n: "1",
      title: "Learn",
      desc: "Read each concept in bite-size parts, with examples and a walkthrough when you need it.",
      stat: { value: lessons, unit: "topics", note: `in ${courses.length} courses` },
    },
    {
      n: "2",
      title: "Practise",
      desc: "Quick checks after every concept, challenges to fix, and a daily review of what you missed.",
      stat: { value: 5, unit: "questions", note: "after every concept" },
    },
    {
      n: "3",
      title: "Test",
      desc: "Take the topic test, then the master test. Wrong answers link straight back to the lesson.",
      stat: { value: MASTER_TEST_SIZE, unit: "questions", note: "in a master test" },
    },
  ];

  const howItWorks = (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-44 sm:pb-60">
      <p className="eyebrow kicker mb-3">How it works</p>
      <StepsSkyline steps={steps} />
      <div className="mt-4 sm:mt-6 rounded-[26px] border border-line bg-panel p-6 sm:p-10 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="text-[24px] headline text-ink">Ready <em>when you are</em></h2>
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
  );

  // Light and dark sections alternate so the pixel edge between them shows.
  return (
    // .landing-page switches on this page's colours and fonts (app/code-prep-ultramarine-gold.css).
    <div className="landing-page contents">
      <style>{FONTS}</style>
      <PixelSections
        sections={[
          { id: "top", content: hero },
          { id: "languages", band: true, content: <LanguagesSection activePaths={courses.map((p) => p.id)} /> },
          { id: "how-you-learn", tall: true, content: features },
          { id: "courses", band: true, content: courseList },
          { id: "how-it-works", content: howItWorks },
        ]}
        footer={
          <HalftoneFooter
            wordmark="Code Prep"
            note={<>For Intellibus Academy <em className="block">team members and learners</em></>}
            columns={[
              {
                title: "Explore",
                links: LANDING_SECTIONS.filter((s) => s.id !== "top").map((s) => ({ label: s.label, href: `#${s.id}`, icon: s.icon })),
              },
              { title: "Account", links: [{ label: "Sign in", href: "/login", icon: "M14 4h5v16h-5M4 12h11M11 8l4 4-4 4" }] },
            ]}
            // Phones: room for the floating dock.
            className="pb-24 md:pb-0"
          />
        }
      />
    </div>
  );
}
