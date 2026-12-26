// The accounts one student may duplicate, for the note on their admin page (UX audit A10).
// Server-only: reads every account with the service-role client. Archived accounts are left out, so
// archiving the spare clears the note. Matching rules are in lib/admin/duplicates.ts.

import { createAdminClient } from "@/lib/supabase/admin";
import { getArchived } from "@/lib/admin/archived";
import { duplicateReason, type DupUser } from "@/lib/admin/duplicates";
import { isAdminRole } from "@/lib/roles";

export interface DuplicateOf {
  id: string;
  name: string | null;
  email: string;
  admin: boolean;
  /** Topic + master tests they've taken */
  tests: number;
  createdAt: string;
  /** Why they look like the same person, e.g. "Same name" */
  reason: string;
}

export async function duplicatesOf(userId: string): Promise<DuplicateOf[]> {
  const supabase = createAdminClient();
  const [{ data: { users } = { users: [] } }, { data: profiles }, archived] = await Promise.all([
    supabase.auth.admin.listUsers({ perPage: 1000 }),
    supabase.from("profiles").select("id, role"),
    getArchived(),
  ]);
  const admins = new Set((profiles ?? []).filter((p) => isAdminRole(p.role)).map((p) => p.id as string));
  // Tests don't affect the match, so they're only counted for the accounts that do match (below).
  const asDup = (u: (typeof users)[number]): DupUser => ({
    id: u.id,
    name: (u.user_metadata?.full_name as string | undefined) ?? null,
    email: u.email ?? "",
    admin: admins.has(u.id),
    tests: 0,
    createdAt: u.created_at,
  });
  const me = users.find((u) => u.id === userId);
  if (!me) return [];
  const self = asDup(me);
  const found = users
    .filter((u) => u.id !== userId && !archived.at.has(u.id))
    .map((u) => {
      const other = asDup(u);
      const reason = duplicateReason(self, other);
      return reason ? { ...other, reason } : null;
    })
    .filter((x): x is DupUser & { reason: string } => x !== null);

  // Test counts for each match, so the admin can see which account was actually used.
  const count = async (table: string, id: string) =>
    (await supabase.from(table).select("id", { count: "exact", head: true }).eq("user_id", id)).count ?? 0;
  return Promise.all(
    found.map(async (d) => ({ ...d, tests: (await count("topic_test_results", d.id)) + (await count("master_test_results", d.id)) }))
  );
}
