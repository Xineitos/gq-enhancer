// Numbers for the admin dashboard (Overview and Needs attention). Server-only: reads everything with
// the service-role client, paged past the 1,000-row request limit.
import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { learningPaths } from "@/lib/paths/data";
import { courseName } from "@/lib/display-name";
import { getArchived } from "@/lib/admin/archived";
import { pathTopicTitle, resultPathId } from "@/lib/pools/path-topics";
import { LESSON_EXTRAS } from "@/lib/lessons/extras";
import { getLessonBySlug } from "@/lib/lessons";
import { isAdminRole } from "@/lib/roles";

/** A master test at or above this counts as passed (the same 80% the app treats as a good score). */
export const PASS_PCT = 80;
/** Struggling: average under this across at least STRUGGLE_MIN tests. */
export const STRUGGLE_PCT = 60;
const STRUGGLE_MIN = 2;
/** Gone quiet: nothing for this many days after being active. */
export const QUIET_DAYS = 14;

const DAY = 86_400_000;
const pctOf = (s: number, t: number) => Math.round((s / t) * 100);
const pathLabel = (id: string) => learningPaths.find((p) => p.id === id)?.label ?? courseName(id);

type Response = { question_id?: string; question: string; chosen: number; correct: number };
type TopicRow = { id: string; user_id: string; subject: string; topic_slug: string; path_id: string | null; score: number; total: number; created_at: string; question_responses: Response[] | null };
type MasterRow = { id: string; user_id: string; subject: string; test_key: string | null; score: number; total: number; created_at: string; question_responses: Response[] | null };

export interface Student {
  id: string;
  name: string;
  email: string;
  tests: number;
  avg: number | null;
  /** Latest test, quick check answer or challenge solve. */
  lastActive: string | null;
  paths: string[];
  /** When they signed up. */
  joined: string;
  /** Archived by an admin (migration 024): left out of the day-to-day views, see getCurrentStudents. */
  archived: boolean;
}

export interface Activity {
  userId: string;
  /** The test result (opens its pop-up on the student's page); null for things that aren't tests. */
  resultId: string | null;
  /** Where the row goes when it isn't a test (a challenge's page). */
  href?: string;
  name: string;
  what: string;
  where: string;
  pct: number | null;
  at: string;
}

const loadAll = cache(async () => {
  const db = createAdminClient();
  const [{ data: { users } = { users: [] } }, profiles, topic, master, checks, solves] = await Promise.all([
    db.auth.admin.listUsers({ perPage: 1000 }),
    db.from("profiles").select("id, role"),
    fetchAll<TopicRow>((from, to) =>
      db.from("topic_test_results").select("id, user_id, subject, topic_slug, path_id, score, total, created_at, question_responses").order("id").range(from, to)
    ),
    fetchAll<MasterRow>((from, to) =>
      db.from("master_test_results").select("id, user_id, subject, test_key, score, total, created_at, question_responses").order("id").range(from, to)
    ),
    // Lesson activity (migration 023); missing tables just mean no lesson activity yet.
    fetchAll<{ user_id: string; answered_at: string }>((from, to) => db.from("lesson_check_answers").select("user_id, answered_at").order("answered_at").range(from, to)),
    fetchAll<{ user_id: string; lesson_key: string; concept: number; challenge: number; solved_at: string }>((from, to) =>
      db.from("lesson_challenge_solves").select("user_id, lesson_key, concept, challenge, solved_at").order("solved_at").range(from, to)
    ),
  ]);
  const admins = new Set((profiles.data ?? []).filter((p) => isAdminRole(p.role)).map((p) => p.id as string));
  return { users, admins, topic: topic.data, master: master.data, checks: checks.data ?? [], solves: solves.data ?? [], error: topic.error ?? master.error };
});

/** Every student (admins left out) with their totals and when they were last active. */
export const getStudents = cache(async (): Promise<Student[]> => {
  const [{ users, admins, topic, master, checks, solves }, archived] = await Promise.all([loadAll(), getArchived()]);
  const acc = new Map<string, { pcts: number[]; last: number; paths: Set<string> }>();
  const get = (id: string) => {
    let e = acc.get(id);
    if (!e) acc.set(id, (e = { pcts: [], last: 0, paths: new Set() }));
    return e;
  };
  const seen = (id: string, at: string) => {
    const e = get(id);
    e.last = Math.max(e.last, Date.parse(at));
  };
  for (const r of topic) {
    get(r.user_id).pcts.push(pctOf(r.score, r.total));
    get(r.user_id).paths.add(resultPathId(r));
    seen(r.user_id, r.created_at);
  }
  for (const r of master) {
    get(r.user_id).pcts.push(pctOf(r.score, r.total));
    if (r.test_key) get(r.user_id).paths.add(r.test_key.split(":")[0]);
    seen(r.user_id, r.created_at);
  }
  for (const c of checks) seen(c.user_id, c.answered_at);
  for (const s of solves) seen(s.user_id, s.solved_at);

  return users
    .filter((u) => !admins.has(u.id))
    .map((u) => {
      const e = acc.get(u.id);
      return {
        id: u.id,
        name: (u.user_metadata?.full_name as string | undefined) || (u.email ?? "").split("@")[0],
        email: u.email ?? "",
        tests: e?.pcts.length ?? 0,
        avg: e?.pcts.length ? Math.round(e.pcts.reduce((a, b) => a + b, 0) / e.pcts.length) : null,
        lastActive: e?.last ? new Date(e.last).toISOString() : null,
        paths: e ? [...e.paths].map(pathLabel) : [],
        joined: u.created_at,
        archived: archived.at.has(u.id),
      };
    });
});

/** Students who aren't archived: the ones Overview, Needs attention and the path counts are about. */
export const getCurrentStudents = cache(async (): Promise<Student[]> => (await getStudents()).filter((s) => !s.archived));

/** Every test and challenge solve by a student, newest first, for the Activity page. */
export interface ActivityRow extends Activity {
  kind: "topic" | "master" | "challenge";
  course: string;
}

export const getAllActivity = cache(async (): Promise<ActivityRow[]> => {
  const { topic, master, solves } = await loadAll();
  const students = await getStudents();
  const names = new Map(students.map((s) => [s.id, s.name]));
  const isStudent = (id: string) => names.has(id);
  const rows: ActivityRow[] = [
    ...topic.filter((r) => isStudent(r.user_id)).map((r) => {
      const pathId = resultPathId(r);
      return {
        kind: "topic" as const,
        course: pathLabel(pathId),
        userId: r.user_id,
        resultId: r.id,
        name: names.get(r.user_id)!,
        what: "took a topic test",
        where: `${pathLabel(pathId)} · ${pathTopicTitle(pathId, r.subject, r.topic_slug) ?? r.topic_slug}`,
        pct: pctOf(r.score, r.total),
        at: r.created_at,
      };
    }),
    ...master.filter((r) => isStudent(r.user_id)).map((r) => {
      const course = pathLabel(r.test_key?.split(":")[0] ?? r.subject);
      return { kind: "master" as const, course, userId: r.user_id, resultId: r.id, name: names.get(r.user_id)!, what: "took a master test", where: course, pct: pctOf(r.score, r.total), at: r.created_at };
    }),
    ...solves.filter((s) => isStudent(s.user_id)).map((s) => {
      const [subj, slug] = s.lesson_key.split("/");
      const lesson = getLessonBySlug(subj, slug);
      const ch = LESSON_EXTRAS[s.lesson_key]?.[s.concept]?.challenges?.[s.challenge];
      return {
        kind: "challenge" as const,
        course: lesson?.title ?? s.lesson_key,
        userId: s.user_id,
        resultId: null,
        href: `/admin/challenge?lesson=${s.lesson_key}&concept=${s.concept}&i=${s.challenge}&user=${s.user_id}`,
        name: names.get(s.user_id)!,
        what: ch ? `solved “${ch.title}”` : "solved a challenge",
        where: lesson ? `${lesson.title} · ${lesson.sections[s.concept]?.heading ?? ""}` : s.lesson_key.replace("/", " · "),
        pct: null,
        at: s.solved_at,
      };
    }),
  ];
  return rows.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
});

/** Was active, then nothing for QUIET_DAYS. Students who never started are isNotStarted instead. */
export const isQuiet = (s: Student, now = Date.now()) => !!s.lastActive && now - Date.parse(s.lastActive) > QUIET_DAYS * DAY;
/** Signed up but no test, quick check answer or challenge yet. */
export const isNotStarted = (s: Student) => !s.lastActive;
export const isStruggling = (s: Student) => s.avg != null && s.tests >= STRUGGLE_MIN && s.avg < STRUGGLE_PCT;

/** One row in a headline number's list (under the numbers on the Overview). */
export interface KpiItem {
  href: string;
  title: string;
  sub: string;
  pct?: number | null;
  /** Small text on the right (a date or "3 tests"). */
  side?: string;
}

export interface Overview {
  days: number;
  students: number;
  newStudents: number;
  active: number;
  activePrev: number;
  tests: number;
  testsPrev: number;
  avg: number | null;
  avgPrev: number | null;
  masterAttempts: number;
  masterPassed: number;
  /**
   * One entry per day, oldest first: the whole range, or from the first day any student took a test
   * when that's later (at least 7 days, so a short history still reads as a chart).
   * The tests taken that day, newest first, for the day list under the charts. */
  daily: { day: string; tests: number; avg: number | null; items: Activity[] }[];
  /** The first day any student took a test, when the charts start there instead of at the range start. */
  trackingSince: string | null;
  /** Per course: its students (lowest average first), each with their tests in the range (newest first). */
  byPath: { id: string; label: string; avg: number; students: number; tests: number; people: { userId: string; name: string; avg: number; tests: Activity[] }[] }[];
  /** Ranked by how sure we are the question is hard (few answers count for less); code = first lines of its code, if any. */
  hardest: { id: string | null; question: string; where: string; wrongPct: number; wrong: number; attempts: number; code: string | null }[];
  recent: Activity[];
  attention: { student: Student; reason: "struggling" | "quiet" | "not-started" }[];
  /** What's behind each headline number. */
  lists: Record<"students" | "active" | "tests" | "avg" | "master", KpiItem[]>;
  error: string | null;
}

export async function getOverview(days: number): Promise<Overview> {
  const { users, admins, topic, master, solves, error } = await loadAll();
  // Archived students are left out of the Overview (their results too), like admins.
  const students = await getCurrentStudents();
  const studentIds = new Set(students.map((s) => s.id));
  const names = new Map(students.map((s) => [s.id, s.name]));
  const now = Date.now();
  const from = now - days * DAY;
  const prevFrom = from - days * DAY;
  const inRange = (at: string, a: number, b: number) => {
    const t = Date.parse(at);
    return t >= a && t < b;
  };

  // Students only: admins trying tests out shouldn't skew the numbers.
  const topicS = topic.filter((r) => studentIds.has(r.user_id));
  const masterS = master.filter((r) => studentIds.has(r.user_id));
  const all = [
    ...topicS.map((r) => ({ ...r, kind: "topic" as const })),
    ...masterS.map((r) => ({ ...r, kind: "master" as const })),
  ];
  const now_ = all.filter((r) => inRange(r.created_at, from, now + DAY));
  const prev = all.filter((r) => inRange(r.created_at, prevFrom, from));
  const avgOf = (rs: { score: number; total: number }[]) => (rs.length ? Math.round(rs.reduce((a, r) => a + pctOf(r.score, r.total), 0) / rs.length) : null);
  const activeIn = (a: number, b: number) => new Set(students.filter((s) => s.lastActive && inRange(s.lastActive, a, b)).map((s) => s.id)).size;

  const describe = (r: (typeof all)[number]): Activity => ({
    userId: r.user_id,
    resultId: r.id,
    name: names.get(r.user_id) ?? "A student",
    what: r.kind === "master" ? "took a master test" : "took a topic test",
    where: r.kind === "topic" ? `${pathLabel(resultPathId(r))} · ${pathTopicTitle(resultPathId(r), r.subject, r.topic_slug) ?? r.topic_slug}` : pathLabel(r.test_key?.split(":")[0] ?? r.subject),
    pct: pctOf(r.score, r.total),
    at: r.created_at,
  });

  // Per day, oldest first. Days before any student took a test are left off the charts (keeping at
  // least a week), so the axis isn't mostly empty days from before tracking began.
  const first = all.reduce((m, r) => Math.min(m, Date.parse(r.created_at)), Infinity);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  let span = days;
  if (Number.isFinite(first)) {
    const firstDay = new Date(first);
    firstDay.setHours(0, 0, 0, 0);
    span = Math.min(days, Math.max(7, Math.round((today.getTime() - firstDay.getTime()) / DAY) + 1));
  }
  const daily: Overview["daily"] = [];
  for (let i = span - 1; i >= 0; i--) {
    const start = new Date(now - i * DAY);
    start.setHours(0, 0, 0, 0);
    const end = start.getTime() + DAY;
    const rs = now_.filter((r) => inRange(r.created_at, start.getTime(), end));
    const items = rs.map(describe).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    daily.push({ day: start.toISOString().slice(0, 10), tests: rs.length, avg: avgOf(rs), items });
  }

  // By course (every result in the range, topic tests by their path, master tests by their test key).
  type CourseAcc = { pcts: number[]; users: Set<string>; byUser: Map<string, Activity[]> };
  const paths = new Map<string, CourseAcc>();
  for (const r of now_) {
    const id = r.kind === "topic" ? resultPathId(r) : r.test_key?.split(":")[0];
    if (!id) continue;
    const e: CourseAcc = paths.get(id) ?? { pcts: [], users: new Set(), byUser: new Map() };
    e.pcts.push(pctOf(r.score, r.total));
    e.users.add(r.user_id);
    e.byUser.set(r.user_id, [...(e.byUser.get(r.user_id) ?? []), describe(r)]);
    paths.set(id, e);
  }
  const byPath = [...paths]
    .map(([id, e]) => ({
      id,
      label: pathLabel(id),
      avg: Math.round(e.pcts.reduce((a, b) => a + b, 0) / e.pcts.length),
      students: e.users.size,
      tests: e.pcts.length,
      people: [...e.byUser]
        .map(([userId, ts]) => ({
          userId,
          name: names.get(userId) ?? "A student",
          avg: Math.round(ts.reduce((a, t) => a + (t.pct ?? 0), 0) / ts.length),
          tests: ts.sort((a, b) => Date.parse(b.at) - Date.parse(a.at)),
        }))
        .sort((a, b) => a.avg - b.avg),
    }))
    .sort((a, b) => b.tests - a.tests)
    .slice(0, 8);

  // Hardest questions in the range (asked at least 5 times).
  const qs = new Map<string, { id: string | null; question: string; where: string; wrong: number; n: number }>();
  for (const r of now_) {
    const where = r.kind === "topic" ? pathTopicTitle(resultPathId(r), r.subject, r.topic_slug) ?? r.topic_slug : `${pathLabel(r.test_key?.split(":")[0] ?? r.subject)} · master test`;
    for (const q of Array.isArray(r.question_responses) ? r.question_responses : []) {
      if (!q?.question) continue;
      const key = q.question_id ?? q.question;
      const e = qs.get(key) ?? { id: q.question_id ?? null, question: q.question, where, wrong: 0, n: 0 };
      e.n++;
      if (q.chosen !== q.correct) e.wrong++;
      qs.set(key, e);
    }
  }
  // Ranked by the lower end of the wrong rate's likely range (Wilson score, 90%), not the raw rate,
  // so "3 of 5 wrong" no longer outranks "5 of 14 wrong" just because fewer people answered it.
  const wilsonLow = (wrong: number, n: number, z = 1.645) => {
    const p = wrong / n;
    return (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n)) / (1 + (z * z) / n);
  };
  const ranked = [...qs.values()]
    .filter((q) => q.n >= 5)
    .map((q) => ({ id: q.id, question: q.question, where: q.where, wrongPct: Math.round((q.wrong / q.n) * 100), wrong: q.wrong, attempts: q.n, score: wilsonLow(q.wrong, q.n) }))
    .sort((a, b) => b.score - a.score || b.attempts - a.attempts)
    .slice(0, 6);
  // Titles like "What does this log?" mean nothing alone: add the first lines of the question's code.
  const codeIds = ranked.map((q) => q.id).filter((id): id is string => !!id);
  const codeById = new Map<string, string>();
  if (codeIds.length) {
    const { data: codeRows } = await createAdminClient().from("pool_questions").select("id, code").in("id", codeIds);
    for (const r of (codeRows ?? []) as { id: string; code: string | null }[]) {
      const lines = (r.code ?? "").split("\n").map((l) => l.trimEnd()).filter((l) => l.trim());
      if (lines.length) codeById.set(r.id, lines.slice(0, 2).join("\n") + (lines.length > 2 ? "\n…" : ""));
    }
  }
  const hardest = ranked.map((q) => ({ id: q.id, question: q.question, where: q.where, wrongPct: q.wrongPct, wrong: q.wrong, attempts: q.attempts, code: (q.id && codeById.get(q.id)) || null }));

  // Latest activity: tests and challenge solves.
  const recent: Activity[] = [
    ...all.map(describe),
    ...solves
      .filter((s) => studentIds.has(s.user_id))
      .map((s) => {
        // "solved “Fix the stale counter”" · lesson · concept, linking to the challenge itself.
        const [subj, slug] = s.lesson_key.split("/");
        const lesson = getLessonBySlug(subj, slug);
        const ch = LESSON_EXTRAS[s.lesson_key]?.[s.concept]?.challenges?.[s.challenge];
        return {
          userId: s.user_id,
          resultId: null,
          href: `/admin/challenge?lesson=${s.lesson_key}&concept=${s.concept}&i=${s.challenge}&user=${s.user_id}`,
          name: names.get(s.user_id) ?? "A student",
          what: ch ? `solved “${ch.title}”` : "solved a challenge",
          where: lesson ? `${lesson.title} · ${lesson.sections[s.concept]?.heading ?? ""}` : s.lesson_key.replace("/", " · "),
          pct: null,
          at: s.solved_at,
        };
      }),
  ]
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
    .slice(0, 9);

  const masterNow = now_.filter((r) => r.kind === "master");
  const attention = [
    ...students.filter(isStruggling).sort((a, b) => (a.avg ?? 0) - (b.avg ?? 0)).map((s) => ({ student: s, reason: "struggling" as const })),
    ...students.filter((s) => isQuiet(s, now) && !isStruggling(s)).map((s) => ({ student: s, reason: "quiet" as const })),
    ...students.filter(isNotStarted).sort((a, b) => Date.parse(a.joined) - Date.parse(b.joined)).map((s) => ({ student: s, reason: "not-started" as const })),
  ];

  // What's behind each headline number.
  const studentHref = (id: string) => `/admin/users/${id}`;
  const testItem = (a: Activity): KpiItem => ({ href: `${studentHref(a.userId)}?test=${a.resultId}`, title: a.name, sub: a.where, pct: a.pct, side: a.at });
  const inRangeBy = new Map<string, number[]>();
  for (const r of now_) inRangeBy.set(r.user_id, [...(inRangeBy.get(r.user_id) ?? []), pctOf(r.score, r.total)]);
  const lists: Overview["lists"] = {
    students: [...students]
      .sort((a, b) => Date.parse(b.joined) - Date.parse(a.joined))
      .map((s) => ({ href: studentHref(s.id), title: s.name, sub: s.paths.length ? s.paths.join(", ") : s.email, pct: s.avg, side: `joined:${s.joined}` })),
    active: students
      .filter((s) => s.lastActive && Date.parse(s.lastActive) >= from)
      .sort((a, b) => Date.parse(b.lastActive!) - Date.parse(a.lastActive!))
      .map((s) => {
        const n = inRangeBy.get(s.id)?.length ?? 0;
        return { href: studentHref(s.id), title: s.name, sub: n ? `${n} test${n === 1 ? "" : "s"} in this range` : "Lessons only (no tests) in this range", side: s.lastActive! };
      }),
    tests: now_.map(describe).sort((a, b) => Date.parse(b.at) - Date.parse(a.at)).map(testItem),
    avg: [...inRangeBy]
      .map(([id, ps]) => ({ id, avg: Math.round(ps.reduce((a, b) => a + b, 0) / ps.length), n: ps.length }))
      .sort((a, b) => a.avg - b.avg)
      .map((x) => ({ href: studentHref(x.id), title: names.get(x.id) ?? "A student", sub: `${x.n} test${x.n === 1 ? "" : "s"} in this range`, pct: x.avg })),
    master: masterNow.map(describe).sort((a, b) => Date.parse(b.at) - Date.parse(a.at)).map(testItem),
  };

  return {
    days,
    lists,
    students: students.length,
    newStudents: users.filter((u) => !admins.has(u.id) && studentIds.has(u.id) && Date.parse(u.created_at) >= from).length,
    active: activeIn(from, now + DAY),
    activePrev: activeIn(prevFrom, from),
    tests: now_.length,
    testsPrev: prev.length,
    avg: avgOf(now_),
    avgPrev: avgOf(prev),
    masterAttempts: masterNow.length,
    masterPassed: masterNow.filter((r) => pctOf(r.score, r.total) >= PASS_PCT).length,
    daily,
    trackingSince: span < days ? new Date(first).toISOString() : null,
    byPath,
    hardest,
    recent,
    attention,
    error: error?.message ?? null,
  };
}
