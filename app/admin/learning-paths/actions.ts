"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAuthUser } from "@/lib/auth";
import { learningPaths } from "@/lib/paths/data";
import type { PathAccessMode } from "@/lib/paths/access";

type Result = { ok: true } | { ok: false; message: string };

const MISSING = "Run migration 017_learning_path_access.sql in Supabase first";

async function requireAdmin(): Promise<string> {
  const user = await getAuthUser();
  if (!user) throw new Error("Not signed in");
  const { data } = await createAdminClient().from("profiles").select("role").eq("id", user.id).single();
  if (data?.role !== 1) throw new Error("Only admins can change learning path access");
  return user.id;
}

const knownPath = (pathId: string) => learningPaths.some((p) => p.id === pathId);
const fail = (e: unknown): Result => {
  const message = e instanceof Error ? e.message : "Something went wrong";
  return { ok: false, message: /learning_path_settings|user_path_access/.test(message) ? MISSING : message };
};

/** Turn a learning path on or off for every student (per-student overrides still win). */
export async function setPathEnabled(pathId: string, enabled: boolean): Promise<Result> {
  try {
    const adminId = await requireAdmin();
    if (!knownPath(pathId)) throw new Error("Unknown learning path");
    const { error } = await createAdminClient()
      .from("learning_path_settings")
      .upsert({ path_id: pathId, enabled, updated_by: adminId, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Per-student override: follow the global setting, always show, or always hide. */
export async function setUserPathAccess(userId: string, pathId: string, mode: PathAccessMode): Promise<Result> {
  try {
    const adminId = await requireAdmin();
    if (!knownPath(pathId)) throw new Error("Unknown learning path");
    const db = createAdminClient();
    const { error } =
      mode === "default"
        ? await db.from("user_path_access").delete().eq("user_id", userId).eq("path_id", pathId)
        : await db.from("user_path_access").upsert({
            user_id: userId,
            path_id: pathId,
            visible: mode === "show",
            updated_by: adminId,
            updated_at: new Date().toISOString(),
          });
    if (error) throw new Error(error.message);
    revalidatePath(`/admin/users/${userId}`);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Turn every learning path on or off for every student at once. */
export async function setAllPathsEnabled(enabled: boolean): Promise<Result> {
  try {
    const adminId = await requireAdmin();
    const now = new Date().toISOString();
    const { error } = await createAdminClient()
      .from("learning_path_settings")
      .upsert(learningPaths.map((p) => ({ path_id: p.id, enabled, updated_by: adminId, updated_at: now })));
    if (error) throw new Error(error.message);
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Set every learning path for one student to the same mode: follow the global setting, show or hide. */
export async function setAllUserPathAccess(userId: string, mode: PathAccessMode): Promise<Result> {
  try {
    const adminId = await requireAdmin();
    const db = createAdminClient();
    const now = new Date().toISOString();
    const { error } =
      mode === "default"
        ? await db.from("user_path_access").delete().eq("user_id", userId)
        : await db.from("user_path_access").upsert(
            learningPaths.map((p) => ({ user_id: userId, path_id: p.id, visible: mode === "show", updated_by: adminId, updated_at: now }))
          );
    if (error) throw new Error(error.message);
    revalidatePath(`/admin/users/${userId}`);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
