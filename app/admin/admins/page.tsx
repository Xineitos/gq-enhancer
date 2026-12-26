import type { Metadata } from "next";
import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminRole, isSuperAdminRole } from "@/lib/roles";

export const metadata: Metadata = { title: "Admins · Admin" };

/**
 * Admin and superadmin accounts, branched off the Students list so staff don't show up as students.
 * Their own test results stay out of every student number (Overview, Students, Needs attention).
 */
export default async function AdminAdminsPage() {
  await requireAdminPage();
  const sb = createAdminClient();
  const [{ data: { users } = { users: [] } }, { data: profiles }] = await Promise.all([
    sb.auth.admin.listUsers({ perPage: 1000 }),
    sb.from("profiles").select("id, role"),
  ]);
  const role = new Map((profiles ?? []).map((p) => [p.id as string, p.role as number]));
  // Test counts for the admins only (head counts, so the 1,000-row limit doesn't cut them short).
  const adminIds = users.filter((u) => isAdminRole(role.get(u.id))).map((u) => u.id);
  const tests = new Map<string, number>();
  await Promise.all(
    adminIds.map(async (id) => {
      const [t, m] = await Promise.all([
        sb.from("topic_test_results").select("id", { count: "exact", head: true }).eq("user_id", id),
        sb.from("master_test_results").select("id", { count: "exact", head: true }).eq("user_id", id),
      ]);
      tests.set(id, (t.count ?? 0) + (m.count ?? 0));
    })
  );

  const admins = users
    .filter((u) => isAdminRole(role.get(u.id)))
    .map((u) => {
      const name = (u.user_metadata?.full_name as string | undefined) ?? u.email ?? u.id;
      return {
        id: u.id,
        name,
        email: u.email ?? "—",
        superadmin: isSuperAdminRole(role.get(u.id)),
        initials: name.split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join(""),
        lastSignIn: u.last_sign_in_at ?? null,
        tests: tests.get(u.id) ?? 0,
      };
    })
    .sort((a, b) => Number(b.superadmin) - Number(a.superadmin) || a.name.localeCompare(b.name));

  const date = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Never");

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="eyebrow mb-2">Admin</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Admins</h1>
          <p className="mt-1 text-[13px] text-ink-muted">Staff accounts. Their tests don&apos;t count towards any student numbers.</p>
        </div>
        <span className="text-[13px] text-ink-muted">
          {admins.length} admin{admins.length === 1 ? "" : "s"} · {admins.filter((a) => a.superadmin).length} superadmin
          {admins.filter((a) => a.superadmin).length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
        {admins.map((a) => (
          <Link
            key={a.id}
            href={`/admin/users/${a.id}`}
            className="flex items-center gap-3 rounded-[22px] border border-line bg-panel p-4 sm:p-5 hover:border-ink-muted/40 transition-colors"
          >
            <span className="w-11 h-11 shrink-0 rounded-full bg-primary text-on-solid text-[15px] font-bold inline-flex items-center justify-center ring-4 ring-tint">
              {a.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2">
                <span className="text-[14px] font-semibold text-ink truncate" title={a.name}>{a.name}</span>
                <span
                  className={`shrink-0 text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded ${
                    a.superadmin ? "bg-perfect-tint text-perfect" : "bg-tint text-ink-muted"
                  }`}
                >
                  {a.superadmin ? "Superadmin" : "Admin"}
                </span>
              </span>
              <span className="block text-[12px] text-ink-muted truncate" title={a.email}>{a.email}</span>
              <span className="block text-[11px] text-ink-soft mt-0.5">
                Last signed in {date(a.lastSignIn)} · {a.tests} test{a.tests === 1 ? "" : "s"} taken
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
