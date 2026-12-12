import Link from "next/link";

const SECTIONS = [
  {
    href: "/admin/users",
    title: "Users",
    description: "View all registered users, their test history, and scores.",
    icon: "M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5M17 9a2.5 2.5 0 1 0 0-5M16.5 14.5c2.4.2 4 1.9 4.5 4.5",
  },
  {
    href: "/admin/learning-paths",
    title: "Learning paths",
    description: "Choose which learning paths and tests students can see.",
    icon: "M4 6h16M4 12h16M4 18h10M17 15l3 3-3 3",
  },
  {
    href: "/admin/custom-master-paths",
    title: "Custom master paths",
    description: "Combine existing master tests into a named path and pick the students who get it.",
    icon: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  },
  {
    href: "/admin/tests",
    title: "Test browser",
    description: "Browse every topic test and master test — all variants and questions.",
    icon: "M7 3h10v18H7zM10 8h4M10 12h4M10 16h2",
  },
  {
    href: "/admin/question-bank",
    title: "Question bank",
    description: "Browse every topic test pool — questions, answers and sections.",
    icon: "M4 6l8-3 8 3-8 3zM4 11l8 3 8-3M4 16l8 3 8-3",
  },
];

export default function AdminPage() {
  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0">
      <div className="mb-8">
        <p className="eyebrow mb-2">Admin</p>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Admin panel</h1>
        <p className="text-sm text-ink-muted mt-1">Manage students, what they can see, and the questions behind every test.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
        {SECTIONS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group relative flex flex-col min-h-[180px] rounded-card border border-line bg-panel p-6 overflow-hidden transition-all hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-sm"
          >
            <span className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full blur-2xl opacity-70 bg-tint" aria-hidden />
            <span className="relative w-11 h-11 rounded-control border border-line bg-subtle text-ink inline-flex items-center justify-center" aria-hidden>
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
                <path d={s.icon} />
              </svg>
            </span>
            <h2 className="relative mt-5 text-[16px] font-semibold text-ink">{s.title}</h2>
            <p className="relative mt-1.5 text-[13px] leading-relaxed text-ink-muted">{s.description}</p>
            <span className="relative mt-auto pt-4 text-[13px] font-medium text-ink-muted group-hover:text-ink transition-colors">Open →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
