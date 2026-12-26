// Learner foundation profile (admin student page, "Foundation profile" tab).
//
// Only what the app actually records is worked out here: topic tests, master tests and the progress
// rule in lib/pools/progress.ts. Everything the profile asks for that the app doesn't track yet
// (cohort, coach, mentor, stage, soft skills, coaching notes, exit decision) is left out and shown
// as "Not mapped yet" by the page, never guessed.

import { courses, type Course } from "@/lib/admin/course-groups";
import { resultPathId } from "@/lib/pools/path-topics";
import { topicProgress, type ProgressMasterResult } from "@/lib/pools/progress";
import { QUIET_DAYS, STRUGGLE_PCT, PASS_PCT } from "@/lib/admin/overview";
import type { PathId } from "@/lib/paths/data";

interface TopicRow {
  subject: string;
  topic_slug: string;
  score: number;
  total: number;
  created_at: string;
  path_id?: string | null;
}
interface MasterRow extends ProgressMasterResult {
  score: number;
  total: number;
}

export interface TopicRef {
  title: string;
  href: string;
  course: string;
}
export interface AreaRef {
  name: string;
  course: string;
  avg: number;
  topics: number;
}
export interface ScoreRow {
  label: string;
  /** Average of the first attempt of every topic tried (%). */
  before: number;
  /** Average of the latest attempt of every topic tried (%). */
  after: number;
}

export interface FoundationProfile {
  started: boolean;
  /** Topics at 100% / every topic in the paths they've worked in. */
  readiness: { pct: number; mastered: number; total: number } | null;
  status: { label: string; tone: "success" | "warning" | "danger" | "muted"; why: string };
  growthArea: AreaRef | null;
  strength: AreaRef | null;
  improvement: (TopicRef & { from: number; to: number }) | null;
  gap: (TopicRef & { best?: number; missed: boolean }) | null;
  /** Passed the topic test (80%+) before, then missed the topic in a master test. */
  blindSpots: TopicRef[];
  overall: ScoreRow | null;
  perCourse: ScoreRow[];
  lastActive: string | null;
}

const pct = (s: number, t: number) => Math.round((s / Math.max(1, t)) * 100);
const mean = (xs: number[]) => Math.round(xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length));
const DAY = 86_400_000;

export function foundationProfile(topicResults: TopicRow[], masterResults: MasterRow[], visible: Set<string>, now = Date.now()): FoundationProfile {
  const progress = topicProgress(topicResults, masterResults);
  const active = new Set<string>([
    ...topicResults.map((r) => resultPathId(r)),
    ...masterResults.flatMap((r) => (r.test_key ? [r.test_key.split(":")[0]] : [])),
  ]);
  const myCourses: Course[] = courses.filter((c) => active.has(c.id) && visible.has(c.id as PathId));

  // Topic results by "subject/slug", oldest first.
  const byTopic = new Map<string, TopicRow[]>();
  for (const r of [...topicResults].sort((a, b) => a.created_at.localeCompare(b.created_at))) {
    const k = `${r.subject}/${r.topic_slug}`;
    byTopic.set(k, [...(byTopic.get(k) ?? []), r]);
  }

  // Readiness: share of topics at 100% across the paths they've worked in.
  const seen = new Set<string>();
  let total = 0;
  let mastered = 0;
  const areas: AreaRef[] = [];
  let improvement: FoundationProfile["improvement"] = null;
  let gap: FoundationProfile["gap"] = null;
  const blindSpots: TopicRef[] = [];
  const perCourse: ScoreRow[] = [];

  for (const c of myCourses) {
    const courseFirst: number[] = [];
    const courseLast: number[] = [];
    for (const g of c.groups) {
      const bests: number[] = [];
      for (const t of g.topics) {
        const rows = byTopic.get(t.key) ?? [];
        const p = progress.get(t.key);
        const href = `/topics/${t.subject}/${t.slug}?path=${c.id}`;
        if (rows.length) {
          courseFirst.push(pct(rows[0].score, rows[0].total));
          courseLast.push(pct(rows.at(-1)!.score, rows.at(-1)!.total));
          bests.push(Math.max(...rows.map((r) => pct(r.score, r.total))));
        }
        if (seen.has(t.key)) continue;
        seen.add(t.key);
        total++;
        if (p?.mastered) mastered++;

        if (rows.length >= 2) {
          const from = pct(rows[0].score, rows[0].total);
          const to = Math.max(...rows.slice(1).map((r) => pct(r.score, r.total)));
          if (to > from && (!improvement || to - from > improvement.to - improvement.from))
            improvement = { title: t.title, href, course: c.label, from, to };
        }
        if (p && !p.mastered && (p.missed || p.tried)) {
          // The gap: missed in a master and not retaken first, then the lowest score.
          const score = p.best ?? -1;
          const cur = gap ? (gap.best ?? -1) : Infinity;
          if (!gap || score < cur) gap = { title: t.title, href, course: c.label, best: p.best, missed: p.missed };
        }
        if (p?.missed && p.missedAt) {
          const passedBefore = rows.some((r) => r.created_at < p.missedAt! && pct(r.score, r.total) >= PASS_PCT);
          if (passedBefore) blindSpots.push({ title: t.title, href, course: c.label });
        }
      }
      if (bests.length) areas.push({ name: g.name, course: c.label, avg: mean(bests), topics: bests.length });
    }
    if (courseFirst.length) perCourse.push({ label: c.label, before: mean(courseFirst), after: mean(courseLast) });
  }

  // Overall test score: first vs latest attempt of every topic tried.
  const firsts = [...byTopic.values()].map((rows) => pct(rows[0].score, rows[0].total));
  const lasts = [...byTopic.values()].map((rows) => pct(rows.at(-1)!.score, rows.at(-1)!.total));
  const overall = firsts.length ? { label: "Topic test average", before: mean(firsts), after: mean(lasts) } : null;

  // Areas need at least two topics tried to count as a strength or a growth area.
  const ranked = areas.filter((a) => a.topics >= 2).sort((a, b) => a.avg - b.avg);
  const growthArea = ranked[0] ?? null;
  const strength = ranked.length > 1 ? ranked.at(-1)! : null;

  const dates = [...topicResults, ...masterResults].map((r) => r.created_at).sort();
  const lastActive = dates.at(-1) ?? null;
  const recent = [...topicResults, ...masterResults]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 5)
    .map((r) => pct(r.score, r.total));
  const recentAvg = recent.length ? mean(recent) : null;

  let status: FoundationProfile["status"];
  if (!lastActive) status = { label: "Not started", tone: "muted", why: "No tests taken yet." };
  else if (now - Date.parse(lastActive) > QUIET_DAYS * DAY)
    status = { label: "Gone quiet", tone: "danger", why: `No tests in the last ${QUIET_DAYS} days.` };
  else if (recentAvg! >= PASS_PCT) status = { label: "On track", tone: "success", why: `Last ${recent.length} tests average ${recentAvg}%.` };
  else if (recentAvg! >= STRUGGLE_PCT) status = { label: "Needs support", tone: "warning", why: `Last ${recent.length} tests average ${recentAvg}%.` };
  else status = { label: "Struggling", tone: "danger", why: `Last ${recent.length} tests average ${recentAvg}%.` };

  return {
    started: !!lastActive,
    readiness: total ? { pct: Math.round((mastered / total) * 100), mastered, total } : null,
    status,
    growthArea,
    strength,
    improvement,
    gap,
    blindSpots,
    overall,
    perCourse,
    lastActive,
  };
}
