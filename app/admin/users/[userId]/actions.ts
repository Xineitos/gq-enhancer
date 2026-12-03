"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { redirect } from "next/navigation";

export async function clearTestHistory(userId: string) {
  const supabase = createAdminClient();
  await Promise.all([
    supabase.from("topic_test_results").delete().eq("user_id", userId),
    supabase.from("master_test_results").delete().eq("user_id", userId),
  ]);
}

export async function deleteAccount(userId: string) {
  const supabase = createAdminClient();
  await supabase.auth.admin.deleteUser(userId);
  redirect("/admin/users");
}
