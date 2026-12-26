import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { learningPaths } from "@/lib/paths/data";
import { resultPathId } from "@/lib/pools/path-topics";
import { listCustomMasterPaths } from "@/lib/custom-master-paths";
import UsersTable, { type UserRow } from "./users-table";
import { getArchived } from "@/lib/admin/archived";
import { findDuplicates } from "@/lib/admin/duplicates";
import { isAdminRole } from "@/lib/roles";

export const metadata: Metadata = { title: "Students · Admin" };


function pct(score: number, total: number) {
  return Math.round((score / total) * 100);
}

type TopicRow = { user_id: string; subject: string; topic_slug: string; path_id: string | null; score: number; total: number };
type MasterRow = { user_id: string; test_key: string | null; score: number; total: number };

export default async function AdminUsersPage() {
  await requireAdminPage();
  const supabase = createAdminClient();

  // Results are paged so counts and averages stay right past the 1,000-row request limit.
  const [{ data: { users } = { users: [] } }, topicRes, masterRes, profilesRes, customList, archived] = await Promise.all([
    supabase.auth.admin.listUsers({ perPage: 1000 }),
    fetchAll<TopicRow>((from, to) =>
      supabase.from("topic_test_results").select("user_id, subject, topic_slug, path_id, score, total").order("id").range(from, to)
    ),
    fetchAll<MasterRow>((from, to) =>
      supabase.from("master_test_results").select("user_id, test_key, score, total").order("id").range(from, to)
    ),
    supabase.from("profiles").select("id, role"),
    listCustomMasterPaths(),
    getArchived(),
  ]);

  const admins = new Set((profilesRes.data ?? []).filter((p) => isAdminRole(p.role)).map((p) => p.id as string));

  // Per user: scores, and the learning paths they've taken tests in.
  const scores = new Map<string, { topic: number; master: number; pcts: number[]; paths: Set<string> }>();
  const entry = (id: string) => {
    let e = scores.get(id);
    if (!e) scores.set(id, (e = { topic: 0, master: 0, pcts: [], paths: new Set() }));
    return e;
  };
  for (const r of topicRes.data) {
    const e = entry(r.user_id);
    e.topic++;
    e.pcts.push(pct(r.score, r.total));
    e.paths.add(resultPathId(r));
  }
  for (const r of masterRes.data) {
    const e = entry(r.user_id);
    e.master++;
    e.pcts.push(pct(r.score, r.total));
    if (r.test_key) e.paths.add(r.test_key.split(":")[0]);
  }

  // Custom master paths each user is assigned to.
  const customByUser = new Map<string, string[]>();
  for (const [pathId, userIds] of customList.students) {
    for (const u of userIds) customByUser.set(u, [...(customByUser.get(u) ?? []), pathId]);
  }

  // Admins and superadmins have their own tab (/admin/admins): this list is students only.
  const allRows: UserRow[] = users.map((u) => {
    const e = scores.get(u.id);
    return {
      id: u.id,
      email: u.email ?? "—",
      name: (u.user_metadata?.full_name as string | undefined) ?? null,
      admin: admins.has(u.id),
      topicTests: e?.topic ?? 0,
      masterTests: e?.master ?? 0,
      avg: e && e.pcts.length ? Math.round(e.pcts.reduce((a, b) => a + b, 0) / e.pcts.length) : null,
      paths: e ? [...e.paths] : [],
      customPaths: customByUser.get(u.id) ?? [],
      createdAt: u.created_at,
      archivedAt: archived.at.get(u.id) ?? null,
    };
  });

  const rows = allRows.filter((r) => !r.admin);

  // Likely duplicate accounts among current ones (the Status filter's "Possible duplicates" lists them).
  // Checked against admins too: a student account can duplicate an admin's.
  const dupCount = findDuplicates(
    allRows.filter((r) => !r.archivedAt).map((r) => ({ id: r.id, name: r.name, email: r.email, admin: r.admin, tests: r.topicTests + r.masterTests, createdAt: r.createdAt }))
  ).matches.size;

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="eyebrow mb-2">Admin</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Students</h1>
        </div>
        <span className="text-[13px] text-ink-muted">
          {/* Archived students are counted on their own, not as students or active. */}
          {rows.filter((r) => !r.archivedAt).length} students · {rows.filter((r) => !r.archivedAt && r.topicTests + r.masterTests > 0).length} have taken tests
          {rows.some((r) => r.archivedAt) && ` · ${rows.filter((r) => r.archivedAt).length} archived`}
          {dupCount > 0 && ` · ${dupCount} possible duplicate${dupCount === 1 ? "" : "s"}`}
        </span>
      </div>
      {(topicRes.error || masterRes.error) && (
        <p className="mb-4 text-xs text-danger">Couldn&apos;t load every test result: {topicRes.error?.message ?? masterRes.error?.message}</p>
      )}
      <UsersTable
        rows={rows}
        paths={learningPaths.map((p) => ({ id: p.id, label: p.label }))}
        customPaths={customList.paths.map((c) => ({ id: c.id, label: c.name }))}
      />
    </div>
  );
}
