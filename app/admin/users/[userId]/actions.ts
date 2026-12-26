"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isAdminRole, isSuperAdminRole } from "@/lib/roles";

/** Server actions can be called directly, so every admin action checks the caller is an admin. */
async function requireAdmin(): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  const { data: me } = await createAdminClient().from("profiles").select("role").eq("id", user.id).single();
  if (!isAdminRole(me?.role)) throw new Error("Only admins can do this");
}

/** Superadmin-only actions (Foundation profile, feedback reviews). */
async function requireSuperAdmin(): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  const { data: me } = await createAdminClient().from("profiles").select("role").eq("id", user.id).single();
  if (!isSuperAdminRole(me?.role)) throw new Error("Only superadmins can do this");
}

export async function clearTestHistory(userId: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await Promise.all([
    supabase.from("topic_test_results").delete().eq("user_id", userId),
    supabase.from("master_test_results").delete().eq("user_id", userId),
    // Also drop the closed pool-test sessions: a closed session with no result looks like a failed
    // save, and starting that test again would re-create the cleared result from it (see "Orphaned
    // attempts" in lib/pools/actions.ts). Their history rows stay (session_id is set to null), so
    // questions already used stay used. Open (unsubmitted) tests are left alone.
    supabase.from("topic_test_sessions").delete().eq("user_id", userId).not("submitted_at", "is", null),
  ]);
}

/**
 * Archive a student who is no longer active (archive = true), or bring them back (false). Nothing is
 * deleted: they keep their account and results, and only drop out of the admin's day-to-day views.
 * Needs migration 024 (profiles.archived_at).
 */
export async function setArchived(userId: string, archive: boolean): Promise<{ ok: true } | { ok: false; message: string }> {
  await requireAdmin();
  const { error } = await createAdminClient()
    .from("profiles")
    .update({ archived_at: archive ? new Date().toISOString() : null })
    .eq("id", userId);
  if (error) {
    return {
      ok: false,
      message: /archived_at/.test(error.message)
        ? "Archiving needs a database update first: run supabase/migrations/024_archived_students.sql in the Supabase SQL editor."
        : error.message,
    };
  }
  // Every admin tab counts students (the Needs attention badge too).
  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function deleteAccount(userId: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await supabase.auth.admin.deleteUser(userId);
  redirect("/admin/users");
}


/**
 * Link a person's Academy feedback reviews (learner_reviews, migration 025) to this student, for when
 * the name on the forms doesn't match their account name. person = the name as written on the forms;
 * null unlinks every review linked to the student.
 */
export async function linkReviews(userId: string, person: string | null): Promise<{ ok: true } | { ok: false; message: string }> {
  await requireSuperAdmin();
  const sb = createAdminClient();
  const { error } = person
    ? await sb.from("learner_reviews").update({ user_id: userId }).eq("person", person).is("user_id", null)
    : await sb.from("learner_reviews").update({ user_id: null }).eq("user_id", userId);
  if (error) return { ok: false, message: error.message };
  revalidatePath(`/admin/users/${userId}`);
  return { ok: true };
}
