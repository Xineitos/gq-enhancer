// Which learning paths a student can see. Admins control this globally (learning_path_settings)
// and per student (user_path_access, which wins over the global setting). Everything is visible by
// default, admins always see every path, and if migration 017 hasn't run nothing is hidden.
//
// A hidden path hides its lessons, topic tests and master tests. A topic shared with another path
// stays reachable while any path that lists it is visible. Topics outside every path aren't gated.
// Server-only: reads with the admin client. Cached per request.

import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { getMyProfile } from "@/lib/auth";
import { learningPaths, type PathId } from "@/lib/paths/data";
import { pathTopicGroups } from "@/lib/pools/path-topics";
import { isAdminRole } from "@/lib/roles";

const ALL_PATH_IDS = learningPaths.map((p) => p.id);

/** "subject/slug" → ids of the paths that list the topic (own, shared or area extra). */
const PATHS_BY_TOPIC = (() => {
  const out = new Map<string, PathId[]>();
  for (const p of learningPaths)
    for (const g of pathTopicGroups(p))
      for (const t of g.topics) {
        const key = `${t.subject}/${t.slug}`;
        const list = out.get(key) ?? [];
        if (!list.includes(p.id)) list.push(p.id);
        out.set(key, list);
      }
  return out;
})();

export type PathAccessMode = "default" | "show" | "hide";

/** Global on/off per path (missing = on). */
export const getPathSettings = cache(async (): Promise<Map<string, boolean>> => {
  const { data, error } = await createAdminClient().from("learning_path_settings").select("path_id, enabled");
  const out = new Map<string, boolean>();
  if (error) return out;
  for (const r of data ?? []) out.set(r.path_id as string, r.enabled as boolean);
  return out;
});

/** Per-student overrides: path id → visible. */
export const getUserPathOverrides = cache(async (userId: string): Promise<Map<string, boolean>> => {
  const { data, error } = await createAdminClient().from("user_path_access").select("path_id, visible").eq("user_id", userId);
  const out = new Map<string, boolean>();
  if (error) return out;
  for (const r of data ?? []) out.set(r.path_id as string, r.visible as boolean);
  return out;
});

/** Paths a student can see (without the admin bypass) — used by the admin pages to show the effect. */
export async function effectiveVisiblePaths(userId: string): Promise<Set<PathId>> {
  const [settings, overrides] = await Promise.all([getPathSettings(), getUserPathOverrides(userId)]);
  return new Set(ALL_PATH_IDS.filter((id) => overrides.get(id) ?? settings.get(id) ?? true));
}

/** Paths the signed-in user can see. Admins see everything. */
export const visiblePathIds = cache(async (userId: string): Promise<Set<PathId>> => {
  const profile = await getMyProfile(userId);
  if (isAdminRole(profile?.role)) return new Set(ALL_PATH_IDS);
  return effectiveVisiblePaths(userId);
});

export async function canAccessPath(userId: string, pathId: string): Promise<boolean> {
  return (await visiblePathIds(userId)).has(pathId as PathId);
}

/** A topic is reachable if any visible path lists it, or if it isn't part of any path. */
export async function canAccessTopic(userId: string, subject: string, slug: string): Promise<boolean> {
  const paths = PATHS_BY_TOPIC.get(`${subject}/${slug}`);
  if (!paths || paths.length === 0) return true;
  const visible = await visiblePathIds(userId);
  return paths.some((p) => visible.has(p));
}

/** True when any visible path includes a topic from this subject (used for the old JS / React master tests). */
export async function canAccessSubject(userId: string, subject: string): Promise<boolean> {
  const visible = await visiblePathIds(userId);
  for (const [key, paths] of PATHS_BY_TOPIC) {
    if (key.startsWith(`${subject}/`) && paths.some((p) => visible.has(p))) return true;
  }
  return false;
}
