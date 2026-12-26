"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAuthUser } from "@/lib/auth";
import { allMasterSpecs, MIGRATION_018, type CustomMasterTestRef } from "@/lib/custom-master-paths";
import { isAdminRole } from "@/lib/roles";

type Result<T = object> = ({ ok: true } & T) | { ok: false; message: string };

async function requireAdmin(): Promise<string> {
  const user = await getAuthUser();
  if (!user) throw new Error("Not signed in");
  const { data } = await createAdminClient().from("profiles").select("role").eq("id", user.id).single();
  if (!isAdminRole(data?.role)) throw new Error("Only admins can manage custom master paths");
  return user.id;
}

const fail = (e: unknown): { ok: false; message: string } => {
  const message = e instanceof Error ? e.message : "Something went wrong";
  return { ok: false, message: /custom_master_path/.test(message) ? MIGRATION_018 : message };
};

function cleanName(name: string): string {
  const n = name.trim().replace(/\s+/g, " ");
  if (!n) throw new Error("Give the custom master path a name");
  if (n.length > 80) throw new Error("Keep the name under 80 characters");
  return n;
}

export async function createCustomMasterPath(name: string): Promise<Result<{ id: string }>> {
  try {
    const adminId = await requireAdmin();
    const { data, error } = await createAdminClient()
      .from("custom_master_paths")
      .insert({ name: cleanName(name), created_by: adminId, updated_by: adminId })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    revalidatePath("/admin/custom-master-paths");
    return { ok: true, id: data.id as string };
  } catch (e) {
    return fail(e);
  }
}

export async function saveCustomMasterPath(
  id: string,
  input: { name: string; description: string; tests: CustomMasterTestRef[]; studentIds: string[] }
): Promise<Result> {
  try {
    const adminId = await requireAdmin();
    const known = new Set(allMasterSpecs().map((s) => `${s.path.id}:${s.domainSlug}`));
    const seen = new Set<string>();
    const tests = input.tests.filter((t) => {
      const key = `${t.pathId}:${t.domainSlug}`;
      if (!known.has(key) || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).map((t) => ({ pathId: t.pathId, domainSlug: t.domainSlug }));
    const studentIds = [...new Set(input.studentIds)];
    const db = createAdminClient();

    const { error } = await db
      .from("custom_master_paths")
      .update({
        name: cleanName(input.name),
        description: input.description.trim() || null,
        tests,
        updated_by: adminId,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
    if (error) throw new Error(error.message);

    // Replace the student list: remove the ones no longer picked, add the new ones.
    const { data: current, error: readError } = await db.from("custom_master_path_students").select("user_id").eq("custom_path_id", id);
    if (readError) throw new Error(readError.message);
    const before = new Set((current ?? []).map((r) => r.user_id as string));
    const removed = [...before].filter((u) => !studentIds.includes(u));
    const added = studentIds.filter((u) => !before.has(u));
    const [del, ins] = await Promise.all([
      removed.length ? db.from("custom_master_path_students").delete().eq("custom_path_id", id).in("user_id", removed) : Promise.resolve({ error: null }),
      added.length
        ? db.from("custom_master_path_students").insert(added.map((user_id) => ({ custom_path_id: id, user_id, added_by: adminId })))
        : Promise.resolve({ error: null }),
    ]);
    if (del.error) throw new Error(del.error.message);
    if (ins.error) throw new Error(ins.error.message);

    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteCustomMasterPath(id: string): Promise<Result> {
  try {
    await requireAdmin();
    const { error } = await createAdminClient().from("custom_master_paths").delete().eq("id", id);
    if (error) throw new Error(error.message);
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Assign or unassign one custom master path for one student (from the student's admin page). */
export async function setUserCustomPathAccess(userId: string, customPathId: string, assigned: boolean): Promise<Result> {
  try {
    const adminId = await requireAdmin();
    const db = createAdminClient();
    const { error } = assigned
      ? await db
          .from("custom_master_path_students")
          .upsert({ custom_path_id: customPathId, user_id: userId, added_by: adminId }, { onConflict: "custom_path_id,user_id" })
      : await db.from("custom_master_path_students").delete().eq("custom_path_id", customPathId).eq("user_id", userId);
    if (error) throw new Error(error.message);
    revalidatePath(`/admin/users/${userId}`);
    revalidatePath(`/admin/custom-master-paths/${customPathId}`);
    revalidatePath("/admin/custom-master-paths");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Assign or unassign every custom master path for one student at once. */
export async function setAllUserCustomPathAccess(userId: string, assigned: boolean): Promise<Result> {
  try {
    const adminId = await requireAdmin();
    const db = createAdminClient();
    if (assigned) {
      const { data: all, error: readError } = await db.from("custom_master_paths").select("id");
      if (readError) throw new Error(readError.message);
      const rows = (all ?? []).map((p) => ({ custom_path_id: p.id as string, user_id: userId, added_by: adminId }));
      if (rows.length) {
        const { error } = await db.from("custom_master_path_students").upsert(rows, { onConflict: "custom_path_id,user_id", ignoreDuplicates: true });
        if (error) throw new Error(error.message);
      }
    } else {
      const { error } = await db.from("custom_master_path_students").delete().eq("user_id", userId);
      if (error) throw new Error(error.message);
    }
    revalidatePath(`/admin/users/${userId}`);
    revalidatePath("/admin/custom-master-paths");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
