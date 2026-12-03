import { createAdminClient } from "@/lib/supabase/admin";
import Link from "next/link";

function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

export default async function AdminUsersPage() {
  const supabase = createAdminClient();

  const [
    { data: { users } = { users: [] } },
    { data: topicRows },
    { data: masterRows },
  ] = await Promise.all([
    supabase.auth.admin.listUsers({ perPage: 200 }),
    supabase.from("topic_test_results").select("user_id, score, total"),
    supabase.from("master_test_results").select("user_id, score, total"),
  ]);

  // Aggregate per user
  const topicByUser = new Map<string, { score: number; total: number }[]>();
  for (const r of topicRows ?? []) {
    const existing = topicByUser.get(r.user_id) ?? [];
    topicByUser.set(r.user_id, [...existing, r]);
  }

  const masterByUser = new Map<string, { score: number; total: number }[]>();
  for (const r of masterRows ?? []) {
    const existing = masterByUser.get(r.user_id) ?? [];
    masterByUser.set(r.user_id, [...existing, r]);
  }

  const rows = users.map((u) => {
    const topic = topicByUser.get(u.id) ?? [];
    const master = masterByUser.get(u.id) ?? [];
    const all = [...topic, ...master];
    const avg =
      all.length > 0
        ? Math.round(all.reduce((sum, r) => sum + pct(r.score, r.total), 0) / all.length)
        : null;
    return {
      id: u.id,
      email: u.email ?? "—",
      name: (u.user_metadata?.full_name as string | undefined) ?? null,
      topicTests: topic.length,
      masterTests: master.length,
      avg,
      createdAt: u.created_at,
    };
  });

  rows.sort((a, b) => (b.topicTests + b.masterTests) - (a.topicTests + a.masterTests));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-2">
        <Link href="/admin" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Admin</Link>
        <span className="text-gray-700">/</span>
        <span className="text-xs text-gray-400">Users</span>
      </div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Users</h1>
        <span className="text-xs text-gray-600">{rows.length} total</span>
      </div>

      <div className="rounded-2xl border border-gray-800 overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-12 px-5 py-3 border-b border-gray-800 bg-gray-900">
          <span className="col-span-4 text-xs text-gray-500 uppercase tracking-wide">User</span>
          <span className="col-span-2 text-xs text-gray-500 uppercase tracking-wide text-center">Topic Tests</span>
          <span className="col-span-2 text-xs text-gray-500 uppercase tracking-wide text-center">Master Tests</span>
          <span className="col-span-2 text-xs text-gray-500 uppercase tracking-wide text-center">Avg Score</span>
          <span className="col-span-2 text-xs text-gray-500 uppercase tracking-wide text-right">Joined</span>
        </div>

        {rows.length === 0 && (
          <div className="px-5 py-10 text-center text-gray-600 text-sm">No users yet.</div>
        )}

        {rows.map((u, i) => (
          <Link
            key={u.id}
            href={`/admin/users/${u.id}`}
            className={`grid grid-cols-12 px-5 py-3.5 hover:bg-gray-800/40 transition-colors ${
              i < rows.length - 1 ? "border-b border-gray-800" : ""
            }`}
          >
            <div className="col-span-4 min-w-0">
              {u.name && <p className="text-sm text-white truncate">{u.name}</p>}
              <p className={`text-xs truncate ${u.name ? "text-gray-500" : "text-white"}`}>{u.email}</p>
            </div>
            <div className="col-span-2 flex items-center justify-center">
              <span className="text-sm text-gray-300">{u.topicTests > 0 ? u.topicTests : "—"}</span>
            </div>
            <div className="col-span-2 flex items-center justify-center">
              <span className="text-sm text-gray-300">{u.masterTests > 0 ? u.masterTests : "—"}</span>
            </div>
            <div className="col-span-2 flex items-center justify-center">
              {u.avg !== null ? (
                <span className={`text-sm font-semibold ${
                  u.avg >= 80 ? "text-green-400" : u.avg >= 60 ? "text-yellow-400" : "text-red-400"
                }`}>
                  {u.avg}%
                </span>
              ) : (
                <span className="text-sm text-gray-700">—</span>
              )}
            </div>
            <div className="col-span-2 flex items-center justify-end">
              <span className="text-xs text-gray-600">
                {new Date(u.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
