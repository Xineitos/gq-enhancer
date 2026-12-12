"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

/** Server actions can be called directly, so every admin action checks the caller is an admin. */
async function requireAdmin(): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  const { data: me } = await createAdminClient().from("profiles").select("role").eq("id", user.id).single();
  if (me?.role !== 1) throw new Error("Only admins can do this");
}

export async function clearTestHistory(userId: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await Promise.all([
    supabase.from("topic_test_results").delete().eq("user_id", userId),
    supabase.from("master_test_results").delete().eq("user_id", userId),
  ]);
}

export async function deleteAccount(userId: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await supabase.auth.admin.deleteUser(userId);
  redirect("/admin/users");
}

/** Grant or remove a user's access to dark mode. Only admins (profiles.role = 1) can change it. */
export async function setDarkModeAccess(userId: string, enabled: boolean): Promise<{ ok: boolean; message?: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Not signed in" };
  const admin = createAdminClient();
  const { data: me } = await admin.from("profiles").select("role").eq("id", user.id).single();
  if (me?.role !== 1) return { ok: false, message: "Only admins can change dark mode access" };

  const { error } = await admin.from("profiles").update({ dark_mode_access: enabled }).eq("id", userId);
  if (error) {
    const missing = error.message.includes("dark_mode_access");
    return { ok: false, message: missing ? "Run migration 015_dark_mode_access.sql first" : error.message };
  }
  revalidatePath(`/admin/users/${userId}`);
  return { ok: true };
}
