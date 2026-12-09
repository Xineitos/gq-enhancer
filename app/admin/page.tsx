import Link from "next/link";

export default function AdminPage() {
  const cards = [
    {
      href: "/admin/users",
      title: "Users",
      description: "View all registered users, their test history, and scores.",
    },
    {
      href: "/admin/learning-paths",
      title: "Learning paths",
      description: "Choose which learning paths and tests students can see.",
    },
    {
      href: "/admin/custom-master-paths",
      title: "Custom master paths",
      description: "Combine existing master tests into a named path and pick the students who get it.",
    },
    {
      href: "/admin/tests",
      title: "Test browser",
      description: "Browse every topic test and master test — all variants and questions.",
    },
    {
      href: "/admin/question-bank",
      title: "Question bank",
      description: "Browse every topic test pool — questions, answers and sections.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <p className="eyebrow mb-2">Admin</p>
        <h1 className="text-2xl font-bold text-ink">Admin panel</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="block bg-panel border border-line rounded-card p-6 transition-colors hover:border-primary/40 hover:bg-subtle"
          >
            <h2 className="text-sm font-bold text-ink mb-1">{c.title}</h2>
            <p className="text-sm text-ink-muted">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
