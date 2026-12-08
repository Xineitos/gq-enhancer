import Link from "next/link";

export default function AdminPage() {
  const cards = [
    {
      href: "/admin/users",
      title: "Users",
      description: "View all registered users, their test history, and scores.",
      color: "border-primary/30 hover:border-primary/50 bg-tint-active",
      label: "text-primary",
    },
    {
      href: "/admin/tests",
      title: "Test Browser",
      description: "Browse every topic test and master test — all variants and questions.",
      color: "border-purple-200 hover:border-purple-200 bg-purple-600",
      label: "text-purple-700",
    },
    {
      href: "/admin/question-bank",
      title: "Question Bank",
      description: "Browse every topic test pool — questions, answers and sections.",
      color: "border-primary/30 hover:border-primary/50 bg-tint-active",
      label: "text-primary",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <p className="text-xs text-ink-soft uppercase tracking-widest mb-2">Admin</p>
        <h1 className="text-2xl font-bold text-ink">Admin Panel</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className={`block rounded-card border p-6 transition-all ${c.color}`}
          >
            <h2 className={`text-lg font-bold mb-1 ${c.label}`}>{c.title}</h2>
            <p className="text-sm text-ink-muted">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
