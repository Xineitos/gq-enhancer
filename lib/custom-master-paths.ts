// Custom master paths: admin-named collections of existing domain master tests, assigned to the
// students the admin picks. Each test inside stays a normal master test (same pool, 40 questions,
// 3 attempts, shared progress with the original). Being assigned a custom master path lets a student
// take its master tests even if the source learning path is hidden for them.
// Server-only: reads with the admin client. Cached per request. Tables come from migration 018.

import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { getMyProfile } from "@/lib/auth";
import { getMasterSpec, slugify, type MasterSpec } from "@/lib/pools/master";
import { learningPaths, type PathArea, type PathTopic } from "@/lib/paths/data";
import { canAccessPath, canAccessTopic } from "@/lib/paths/access";
import { isAdminRole } from "@/lib/roles";

export interface CustomMasterTestRef {
  pathId: string;
  domainSlug: string;
}

export interface CustomMasterPath {
  id: string;
  name: string;
  description: string | null;
  tests: CustomMasterTestRef[];
  updatedAt: string;
}

export const MIGRATION_018 = "Run migration 018_custom_master_paths.sql in Supabase first";

type Row = { id: string; name: string; description: string | null; tests: unknown; updated_at: string };

function parseTests(raw: unknown): CustomMasterTestRef[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (t): t is CustomMasterTestRef => !!t && typeof t.pathId === "string" && typeof t.domainSlug === "string"
  );
}

const toPath = (r: Row): CustomMasterPath => ({
  id: r.id,
  name: r.name,
  description: r.description,
  tests: parseTests(r.tests),
  updatedAt: r.updated_at,
});

/** Every master test on the site (all paths, all domains), for the admin picker. */
export function allMasterSpecs(): MasterSpec[] {
  return learningPaths.flatMap((p) =>
    p.domains.map((d) => getMasterSpec(p.id, slugify(d.name))).filter((s): s is MasterSpec => !!s)
  );
}

/** Resolve a custom path's test refs to specs, dropping any that no longer exist. */
export function specsFor(path: CustomMasterPath): MasterSpec[] {
  return path.tests.map((t) => getMasterSpec(t.pathId, t.domainSlug)).filter((s): s is MasterSpec => !!s);
}

/** All custom master paths (admin). `missing` is true when migration 018 hasn't run. */
export async function listCustomMasterPaths(): Promise<{ paths: CustomMasterPath[]; students: Map<string, string[]>; missing: boolean }> {
  const db = createAdminClient();
  const [paths, students] = await Promise.all([
    db.from("custom_master_paths").select("id, name, description, tests, updated_at").order("name"),
    db.from("custom_master_path_students").select("custom_path_id, user_id"),
  ]);
  if (paths.error) return { paths: [], students: new Map(), missing: true };
  const byPath = new Map<string, string[]>();
  for (const r of students.data ?? []) {
    const list = byPath.get(r.custom_path_id as string) ?? [];
    list.push(r.user_id as string);
    byPath.set(r.custom_path_id as string, list);
  }
  return { paths: (paths.data as Row[]).map(toPath), students: byPath, missing: false };
}

export async function getCustomMasterPath(id: string): Promise<{ path: CustomMasterPath; studentIds: string[] } | null> {
  const db = createAdminClient();
  const [path, students] = await Promise.all([
    db.from("custom_master_paths").select("id, name, description, tests, updated_at").eq("id", id).maybeSingle(),
    db.from("custom_master_path_students").select("user_id").eq("custom_path_id", id),
  ]);
  if (path.error || !path.data) return null;
  return { path: toPath(path.data as Row), studentIds: (students.data ?? []).map((r) => r.user_id as string) };
}

/** Custom master paths the signed-in user can see: assigned ones, or all of them for admins. */
export const customPathsForUser = cache(async (userId: string): Promise<CustomMasterPath[]> => {
  const db = createAdminClient();
  const profile = await getMyProfile(userId);
  if (isAdminRole(profile?.role)) {
    const { data, error } = await db.from("custom_master_paths").select("id, name, description, tests, updated_at").order("name");
    return error ? [] : (data as Row[]).map(toPath);
  }
  const { data: links, error } = await db.from("custom_master_path_students").select("custom_path_id").eq("user_id", userId);
  if (error || !links || links.length === 0) return [];
  const { data } = await db
    .from("custom_master_paths")
    .select("id, name, description, tests, updated_at")
    .in("id", links.map((l) => l.custom_path_id as string))
    .order("name");
  return ((data ?? []) as Row[]).map(toPath);
});

/** True when one of the user's custom master paths includes this master test. */
export async function hasCustomMasterAccess(userId: string, pathId: string, domainSlug: string): Promise<boolean> {
  const paths = await customPathsForUser(userId);
  return paths.some((p) => p.tests.some((t) => t.pathId === pathId && t.domainSlug === domainSlug));
}

/** A master test is open to a student if its learning path is visible or a custom master path includes it. */
export async function canAccessMasterTest(userId: string, pathId: string, domainSlug: string): Promise<boolean> {
  return (await canAccessPath(userId, pathId)) || (await hasCustomMasterAccess(userId, pathId, domainSlug));
}

// ---------------------------------------------------------------- topics of a custom path

export interface CustomTopicSection {
  spec: MasterSpec;
  /** The master test's learning areas, keeping only the topics the master test covers. */
  areas: (PathArea & { topics: PathTopic[] })[];
}

/** Where a path topic's lesson and tests live (linked topics live under another subject). */
export const topicTarget = (pathId: string, t: PathTopic) => ({ subject: t.link?.subject ?? pathId, slug: t.link?.slug ?? t.slug });

/** The topics each of a custom path's master tests covers, laid out like the learning path. */
export function customPathTopicSections(path: CustomMasterPath): CustomTopicSection[] {
  return specsFor(path).map((spec) => {
    const covered = new Set(spec.topics.map((t) => `${t.subject}/${t.slug}`));
    const areas = spec.domain.areas
      .map((a) => ({
        ...a,
        topics: a.topics.filter((t) => {
          const { subject, slug } = topicTarget(spec.path.id, t);
          return covered.has(`${subject}/${slug}`);
        }),
      }))
      .filter((a) => a.topics.length > 0);
    return { spec, areas };
  });
}

/** True when this custom path covers the topic through one of its master tests. */
export function customPathHasTopic(path: CustomMasterPath, subject: string, slug: string): boolean {
  return specsFor(path).some((s) => s.topics.some((t) => t.subject === subject && t.slug === slug));
}

/** The user's custom path `cp`, if it exists for them and covers this topic. */
export async function customPathForTopic(userId: string, cp: string | undefined, subject: string, slug: string) {
  if (!cp) return undefined;
  return (await customPathsForUser(userId)).find((p) => p.id === cp && customPathHasTopic(p, subject, slug));
}

/** A topic is open if a visible learning path lists it or one of the user's custom paths covers it. */
export async function canAccessTopicOrCustom(userId: string, subject: string, slug: string): Promise<boolean> {
  if (await canAccessTopic(userId, subject, slug)) return true;
  return (await customPathsForUser(userId)).some((p) => customPathHasTopic(p, subject, slug));
}
