// Groups topics by course (GQ learning path) → group → topic for the admin and profile views.
//
// Each course lists every testable topic of its learning path, grouped by skill domain — the
// path's own topics, topics shared from another path or the original JavaScript / React subjects,
// and area extras (the same list the Question Bank uses). Results are stored by (subject,
// topic_slug) plus the path the test was taken from (path_id), so a path only shows for a student
// once they've worked on it; older results without a path count towards the topic's home path.

import { learningPaths } from "@/lib/paths/data";
import { SUBJECTS } from "@/lib/subjects";
import { pathTopicGroups, resultPathId } from "@/lib/pools/path-topics";

export interface CourseTopic {
  /** "subject/slug" — matches a result row */
  key: string;
  subject: string;
  slug: string;
  title: string;
}

export interface CourseGroup {
  name: string;
  /** Tailwind text class for the group heading */
  text: string;
  topics: CourseTopic[];
}

export interface Course {
  id: string;
  label: string;
  text: string;
  groups: CourseGroup[];
}

const UI = "ui-engineer";

function buildCourses(): Course[] {
  const ordered = [...learningPaths].sort((a, b) => (a.id === UI ? -1 : b.id === UI ? 1 : 0));
  return ordered.map((path) => {
    const meta = SUBJECTS[path.id];
    const groups: CourseGroup[] = pathTopicGroups(path).map((g) => ({
      name: g.domain,
      text: meta.text,
      topics: g.topics.map((t) => ({ key: `${t.subject}/${t.slug}`, subject: t.subject, slug: t.slug, title: t.title })),
    }));
    return { id: path.id, label: path.label, text: meta.text, groups };
  });
}

export const courses: Course[] = buildCourses();

const index = new Map<string, { course: Course; group: CourseGroup; topic: CourseTopic }>();
for (const course of courses) {
  for (const group of course.groups) {
    for (const topic of group.topics) {
      if (!index.has(topic.key)) index.set(topic.key, { course, group, topic });
    }
  }
}

/**
 * Where a topic sits: in the given course (the path a test was taken from) when it lists the topic,
 * otherwise the topic's home course — its own path, or UI Engineer for original JavaScript / React topics.
 */
export function locateTopic(subject: string, slug: string, courseId?: string | null) {
  const key = `${subject}/${slug}`;
  const home = courses.find((c) => c.id === courseId) ?? courses.find((c) => c.id === subject);
  if (home) {
    for (const group of home.groups) {
      const topic = group.topics.find((t) => t.key === key);
      if (topic) return { course: home, group, topic };
    }
  }
  return index.get(key) ?? null;
}

export const OTHER_COURSE_ID = "other";

/**
 * Group result rows into course → group → topic, keeping catalog order.
 * Rows that don't match a known topic go into an "Other" course.
 */
export function groupResults<R extends { subject: string; topic_slug: string; path_id?: string | null }>(rows: R[]) {
  type TopicBucket = { topic: CourseTopic; rows: R[] };
  type GroupBucket = { group: CourseGroup; topics: Map<string, TopicBucket> };
  type CourseBucket = { course: Course; groups: Map<string, GroupBucket> };

  const byCourse = new Map<string, CourseBucket>();
  const other: Course = { id: OTHER_COURSE_ID, label: "Other", text: "text-ink-muted", groups: [] };
  const otherGroup: CourseGroup = { name: "Unmapped topics", text: "text-ink-muted", topics: [] };

  for (const r of rows) {
    const hit = locateTopic(r.subject, r.topic_slug, resultPathId(r));
    const course = hit?.course ?? other;
    const group = hit?.group ?? otherGroup;
    const topic =
      hit?.topic ?? {
        key: `${r.subject}/${r.topic_slug}`,
        subject: r.subject,
        slug: r.topic_slug,
        title: r.topic_slug.replace(/-/g, " "),
      };

    let c = byCourse.get(course.id);
    if (!c) byCourse.set(course.id, (c = { course, groups: new Map() }));
    let g = c.groups.get(group.name);
    if (!g) c.groups.set(group.name, (g = { group, topics: new Map() }));
    let t = g.topics.get(topic.key);
    if (!t) g.topics.set(topic.key, (t = { topic, rows: [] }));
    t.rows.push(r);
  }

  const courseOrder = [...courses.map((c) => c.id), OTHER_COURSE_ID];
  return [...byCourse.values()]
    .sort((a, b) => courseOrder.indexOf(a.course.id) - courseOrder.indexOf(b.course.id))
    .map((c) => {
      const groupOrder = c.course.groups.map((g) => g.name);
      return {
        course: c.course,
        groups: [...c.groups.values()]
          .sort((a, b) => groupOrder.indexOf(a.group.name) - groupOrder.indexOf(b.group.name))
          .map((g) => {
            const topicOrder = g.group.topics.map((t) => t.key);
            return {
              group: g.group,
              topics: [...g.topics.values()].sort(
                (a, b) => topicOrder.indexOf(a.topic.key) - topicOrder.indexOf(b.topic.key)
              ),
            };
          }),
      };
    });
}
