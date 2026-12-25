import type { ReactNode } from "react";
import Link from "next/link";
import LogoGrid, { type Logo } from "@/components/logo-grid";
import type { PathId } from "@/lib/paths/data";

interface Tech extends Logo {
  /** Courses that teach it. It shows only while at least one of them is switched on. */
  paths: PathId[];
}

const LANGUAGES: Tech[] = [
  { name: "JavaScript", logo: "javascript", colors: ["#F0DB4F"], paths: ["ui-engineer", "full-stack-engineer", "dotnet-engineer"] },
  { name: "Java", logo: "java", colors: ["#EA2D2E", "#2F9BE0"], paths: ["java-engineer", "sdet", "full-stack-engineer", "sql-server-dba"] },
  { name: "C#", logo: "csharp", colors: ["#B45CC9"], paths: ["dotnet-engineer"] },
  { name: "Python", logo: "python", colors: ["#5A9FD4", "#FFD43B"], paths: ["data-engineer", "data-engineer-aws"] },
  { name: "SQL", logo: "sql", colors: ["#3BA9F0"], paths: ["sql-server-dba", "data-engineer", "data-engineer-aws", "full-stack-engineer", "dotnet-engineer"] },
  { name: "HTML", logo: "html", colors: ["#F16529"], paths: ["ui-engineer", "full-stack-engineer"] },
  { name: "CSS", logo: "css", colors: ["#33A9DC"], paths: ["ui-engineer", "full-stack-engineer"] },
  { name: "Bash", logo: "bash", colors: ["#4DA925"], paths: ["java-engineer", "full-stack-engineer"] },
  { name: "Groovy", logo: "groovy", colors: ["#5FB2D1"], paths: ["jmeter-performance"] },
];

const TOOLS: Tech[] = [
  { name: "React", logo: "react", colors: ["#61DAFB"], paths: ["ui-engineer", "full-stack-engineer"] },
  { name: "Spring", logo: "spring", colors: ["#77BC1F"], paths: ["java-engineer"] },
  { name: ".NET", logo: "dotnet", colors: ["#9B6BE0"], paths: ["dotnet-engineer"] },
  { name: "AWS", logo: "aws", colors: ["#F90"], paths: ["data-engineer-aws", "sql-server-dba"] },
  { name: "Kafka", logo: "kafka", colors: ["#FFFFFF"], paths: ["messaging-queues"] },
  { name: "Datadog", logo: "datadog", colors: ["#9A5BE0"], paths: ["datadog-observability"] },
];

/** Corners cut in two square steps, echoing the pixel edge between the landing sections. */
const STEPPED =
  "[--s:10px] sm:[--s:18px] [clip-path:polygon(calc(2*var(--s))_0,calc(100%-2*var(--s))_0,calc(100%-2*var(--s))_var(--s),calc(100%-var(--s))_var(--s),calc(100%-var(--s))_calc(2*var(--s)),100%_calc(2*var(--s)),100%_calc(100%-2*var(--s)),calc(100%-var(--s))_calc(100%-2*var(--s)),calc(100%-var(--s))_calc(100%-var(--s)),calc(100%-2*var(--s))_calc(100%-var(--s)),calc(100%-2*var(--s))_100%,calc(2*var(--s))_100%,calc(2*var(--s))_calc(100%-var(--s)),var(--s)_calc(100%-var(--s)),var(--s)_calc(100%-2*var(--s)),0_calc(100%-2*var(--s)),0_calc(2*var(--s)),var(--s)_calc(2*var(--s)),var(--s)_var(--s),calc(2*var(--s))_var(--s))]";

function Column({ eyebrow, title, desc, link, items }: { eyebrow: string; title: ReactNode; desc: string; link: { href: string; label: string }; items: Tech[] }) {
  return (
    <div className="flex min-w-0 flex-col">
      <div className="mx-auto max-w-[44ch] text-center">
        <p className="eyebrow kicker mb-3 justify-center">{eyebrow}</p>
        <h2 className="text-balance text-[26px] sm:text-[30px] leading-[1.15] headline text-ink">{title}</h2>
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-muted">{desc}</p>
        <Link
          href={link.href}
          className="group/link mt-5 inline-flex items-center gap-1.5 rounded-xs text-[14px] font-semibold text-ink underline-offset-4 hover:underline"
        >
          {link.label} <span aria-hidden className="transition-transform group-hover/link:translate-x-0.5 motion-reduce:transition-none">→</span>
        </Link>
      </div>
      <LogoGrid items={items} label={eyebrow} />
    </div>
  );
}

/** Landing page: the languages the courses teach, beside the frameworks and tools they're used with. */
export default function LanguagesSection({ activePaths }: { activePaths: PathId[] }) {
  const taught = (t: Tech) => t.paths.some((id) => activePaths.includes(id));
  const languages = LANGUAGES.filter(taught);
  const tools = TOOLS.filter(taught);

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Two clipped layers: the outer one shows through as a 1px border that follows the steps. */}
      <div className={`bg-line p-px ${STEPPED}`}>
        <div className={`bg-panel px-5 py-14 sm:px-12 sm:py-20 ${STEPPED}`}>
          <div className={`mx-auto grid gap-16 lg:gap-14 ${languages.length && tools.length ? "max-w-[1240px] lg:grid-cols-2" : "max-w-[620px]"}`}>
            {languages.length > 0 && (
              <Column
                eyebrow="Languages"
                title={<>The languages <em className="block">you&apos;ll learn</em></>}
                desc="Read each one line by line, fix real snippets in it, then take the test to see what stuck."
                link={{ href: "#courses", label: "See the courses" }}
                items={languages}
              />
            )}
            {tools.length > 0 && (
              <Column
                eyebrow="Frameworks and tools"
                title={<>The tools <em className="block">you&apos;ll use them with</em></>}
                desc="Go past syntax into the frameworks, cloud services and platforms that real systems run on."
                link={{ href: "/login", label: "Sign in to start" }}
                items={tools}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
