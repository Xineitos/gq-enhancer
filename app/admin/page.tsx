import Link from "next/link";

export default function AdminPage() {
  const cards = [
    {
      href: "/admin/users",
      title: "Users",
      description: "View all registered users, their test history, and scores.",
      color: "border-indigo-500/20 hover:border-indigo-500/40 bg-indigo-500/5",
      label: "text-indigo-400",
    },
    {
      href: "/admin/tests",
      title: "Test Browser",
      description: "Browse every topic test and master test — all variants and questions.",
      color: "border-purple-500/20 hover:border-purple-500/40 bg-purple-500/5",
      label: "text-purple-400",
    },
    {
      href: "/admin/question-bank",
      title: "Question Bank",
      description: "Browse every topic test pool — questions, answers and sections.",
      color: "border-orange-500/20 hover:border-orange-500/40 bg-orange-500/5",
      label: "text-orange-400",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">Admin</p>
        <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className={`block rounded-2xl border p-6 transition-all ${c.color}`}
          >
            <h2 className={`text-lg font-bold mb-1 ${c.label}`}>{c.title}</h2>
            <p className="text-sm text-gray-400">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
