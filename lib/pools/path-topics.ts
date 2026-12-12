// Every testable topic of a learning path, grouped by skill domain — the path's own topics, topics
// linked to another subject's pool (shared) and area extras. Used by the admin Question Bank and the
// per-student pool tab so both list topics the same way.

import { learningPaths, type LearningPath } from "@/lib/paths/data";
import { getTopicBySlug } from "@/lib/topics/data";

export interface NavTopic {
  /** Subject the pool is stored under (another path or javascript/react for shared topics) */
  subject: string;
  slug: string;
  title: string;
}

export function pathTopicGroups(path: LearningPath): { domain: string; topics: NavTopic[] }[] {
  return path.domains
    .map((d) => {
      const seen = new Set<string>();
      const topics: NavTopic[] = [];
      const add = (t: NavTopic) => {
        const k = `${t.subject}/${t.slug}`;
        if (!seen.has(k)) {
          seen.add(k);
          topics.push(t);
        }
      };
      for (const area of d.areas) {
        for (const t of area.topics) {
          if (t.notCovered) continue;
          add(t.link ? { subject: t.link.subject, slug: t.link.slug, title: t.title } : { subject: path.id, slug: t.slug, title: t.title });
        }
        for (const e of area.extras) {
          add({ subject: e.subject, slug: e.slug, title: getTopicBySlug(e.subject as never, e.slug)?.title ?? e.slug });
        }
      }
      return { domain: d.name, topics };
    })
    .filter((g) => g.topics.length > 0);
}

/** Labels of every path that lists this pool (more than one = shared). */
export function pathsUsingTopic(subject: string, slug: string): string[] {
  return learningPaths
    .filter((p) => pathTopicGroups(p).some((g) => g.topics.some((t) => t.subject === subject && t.slug === slug)))
    .map((p) => p.label);
}

/** True when the learning path lists this topic (its own, shared or an area extra). */
export function pathIncludesTopic(pathId: string, subject: string, slug: string): boolean {
  const path = learningPaths.find((p) => p.id === pathId);
  return !!path && pathTopicGroups(path).some((g) => g.topics.some((t) => t.subject === subject && t.slug === slug));
}

/** The path a topic belongs to: its own path, or UI Engineer for the original JavaScript / React topics. */
export function homePathId(subject: string): string {
  return learningPaths.some((p) => p.id === subject) ? subject : "ui-engineer";
}

/** The path a topic result counts towards: the path it was taken from, else the topic's home path. */
export function resultPathId(r: { subject: string; topic_slug: string; path_id?: string | null }): string {
  if (r.path_id && pathIncludesTopic(r.path_id, r.subject, r.topic_slug)) return r.path_id;
  return homePathId(r.subject);
}

/** The name a learning path gives a topic (a linked topic can be called something else in each path). */
export function pathTopicTitle(pathId: string, subject: string, slug: string): string | undefined {
  const path = learningPaths.find((p) => p.id === pathId);
  if (!path) return undefined;
  for (const g of pathTopicGroups(path)) {
    const t = g.topics.find((x) => x.subject === subject && x.slug === slug);
    if (t) return t.title;
  }
  return undefined;
}
