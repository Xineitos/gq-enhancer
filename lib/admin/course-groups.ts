// Groups topics by course (GQ learning path) → group → topic for the admin views.
//
// Results are stored by (subject, topic_slug). JavaScript / React results belong to the
// UI Engineer course (groups "JavaScript" and "React"); results for a learning-path topic
// belong to that path, grouped by its skill domain. Path topics that link to an existing
// JavaScript / React topic are not listed twice — their results are the JS/React ones.

import { learningPaths } from "@/lib/paths/data";
import { jsTopics, reactTopics } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";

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
  const out: Course[] = [];
  const ordered = [...learningPaths].sort((a, b) => (a.id === UI ? -1 : b.id === UI ? 1 : 0));

  for (const path of ordered) {
    const meta = SUBJECTS[path.id];
    const groups: CourseGroup[] = [];

    if (path.id === UI) {
      groups.push({
        name: "JavaScript",
        text: SUBJECTS.javascript.text,
        topics: jsTopics.map((t) => ({ key: `javascript/${t.slug}`, subject: "javascript", slug: t.slug, title: t.title })),
      });
      groups.push({
        name: "React",
        text: SUBJECTS.react.text,
        topics: reactTopics.map((t) => ({ key: `react/${t.slug}`, subject: "react", slug: t.slug, title: t.title })),
      });
    }

    for (const domain of path.domains) {
      if (path.id === UI && (domain.name === "JavaScript" || domain.name === "React")) continue;
      const topics = domain.areas
        .flatMap((a) => a.topics)
        .filter((t) => !t.link)
        .map((t) => ({ key: `${path.id}/${t.slug}`, subject: path.id, slug: t.slug, title: t.title }));
      if (topics.length > 0) groups.push({ name: domain.name, text: meta.text, topics });
    }

    out.push({ id: path.id, label: path.label, text: meta.text, groups });
  }
  return out;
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

export function locateTopic(subject: string, slug: string) {
  return index.get(`${subject}/${slug}`) ?? null;
}

export const OTHER_COURSE_ID = "other";

/**
 * Group result rows into course → group → topic, keeping catalog order.
 * Rows that don't match a known topic go into an "Other" course.
 */
export function groupResults<R extends { subject: string; topic_slug: string }>(rows: R[]) {
  type TopicBucket = { topic: CourseTopic; rows: R[] };
  type GroupBucket = { group: CourseGroup; topics: Map<string, TopicBucket> };
  type CourseBucket = { course: Course; groups: Map<string, GroupBucket> };

  const byCourse = new Map<string, CourseBucket>();
  const other: Course = { id: OTHER_COURSE_ID, label: "Other", text: "text-gray-400", groups: [] };
  const otherGroup: CourseGroup = { name: "Unmapped topics", text: "text-gray-400", topics: [] };

  for (const r of rows) {
    const hit = locateTopic(r.subject, r.topic_slug);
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
