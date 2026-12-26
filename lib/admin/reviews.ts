// Academy feedback reviews (learner_reviews, migration 025) for the admin Foundation profile tab.
//
// Rows are imported from the form exports (scripts/import-reviews.mjs) and matched to a student by
// user_id (linked by an admin) or by name. Ratings are mapped onto the profile's skills question by
// question; a skill with no matching question stays "Not mapped yet" on the page.

import { createAdminClient } from "@/lib/supabase/admin";

export interface Review {
  id: string;
  kind: "lead" | "peer";
  submitted_at: string;
  week_ending: string | null;
  team: string | null;
  reviewer: string;
  reviewer_role: string | null;
  person: string;
  person_key: string;
  person_role: string | null;
  user_id: string | null;
  status: string | null;
  ratings: Record<string, number>;
  answers: Record<string, string>;
  avg: number | null;
}

export const personKey = (name: string) => name.toLowerCase().replace(/[^a-z]/g, "");

/** Name keys a student can match: the full name, and first + last name only. */
function nameKeys(name: string): string[] {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const keys = new Set([personKey(name)]);
  if (parts.length > 2) keys.add(personKey(parts[0] + parts.at(-1)!));
  return [...keys].filter(Boolean);
}

export interface ReviewLookup {
  /** The table doesn't exist yet (migration 025 not run). */
  missing: boolean;
  reviews: Review[];
  /** People in the reviews who aren't linked to any account and don't match this student (for the link picker). */
  unlinked: string[];
}

export async function reviewsFor(userId: string, name: string): Promise<ReviewLookup> {
  const sb = createAdminClient();
  const { data, error } = await sb.from("learner_reviews").select("*").order("submitted_at");
  if (error) return { missing: true, reviews: [], unlinked: [] };
  const all = (data ?? []) as Review[];
  const keys = new Set(nameKeys(name));
  // Linked rows win; name matches only count for rows not linked to someone else.
  const linkedKeys = new Set(all.filter((r) => r.user_id === userId).map((r) => r.person_key));
  const reviews = all.filter((r) => r.user_id === userId || (!r.user_id && (keys.has(r.person_key) || linkedKeys.has(r.person_key))));
  const unlinked = [...new Set(all.filter((r) => !r.user_id && !keys.has(r.person_key)).map((r) => r.person))].sort();
  return { missing: false, reviews, unlinked };
}

/* ---------- Mapping questions onto the profile ---------- */

/** Technical skill compared with where they should be -> 1..5. */
const LEVEL: Record<string, number> = { "Well below": 1, Below: 2, Meeting: 3, Above: 4, "Well above": 5 };

const Q = {
  onTime: "Arrives on time and stays for the full session",
  responds: "Responds to messages within an agreed time",
  followThrough: "Follows through on agreed responsibilities",
  updates: "Shares updates clearly and in time for the team to act",
  constructive: "Contributes constructively to team activities",
  respectful: "Treats teammates respectfully",
  feedback: "Uses feedback to improve how they work",
  prepared: "Comes prepared for sessions and assigned activities",
  apply: "Makes a visible effort to apply what they're learning",
  askHelp: "Asks for help when stuck instead of going quiet",
};

/** Profile skill -> the form questions averaged for it (null: no question fits, stays unmapped). */
export const FOUNDATION_MAP: Record<string, string[] | null> = {
  "Self-awareness": [Q.feedback],
  Resourcefulness: [Q.apply],
  "Task intake": [Q.prepared],
  "Definition of done": [Q.followThrough],
  "Checklist thinking": null,
  "Blocker judgment": [Q.askHelp],
  "Evidence-based delivery": null,
  "Communication discipline": [Q.responds],
  "Personal habits": [Q.onTime],
};

export const SCORECARD_MAP: Record<string, string[] | "level" | null> = {
  "GQ baseline": null,
  "Learning ability": "level",
  Resourcefulness: [Q.apply],
  Communication: [Q.updates],
  "Problem-solving": null,
  Confidence: null,
  "Team behaviour": [Q.constructive, Q.respectful],
  "Work discipline": [Q.followThrough],
  "Evidence quality": null,
};

const round1 = (n: number) => Math.round(n * 10) / 10;

function value(r: Review, qs: string[] | "level"): number | null {
  if (qs === "level") return LEVEL[r.answers["Technical skill compared with where they should be at this point"]] ?? null;
  const vs = qs.map((q) => r.ratings[q]).filter((v): v is number => typeof v === "number");
  return vs.length ? vs.reduce((a, b) => a + b, 0) / vs.length : null;
}

export interface SkillScore {
  score: number;
  /** How many reviews rated it. */
  n: number;
  source: string;
}
export interface SkillChange {
  before: number | null;
  after: number;
  n: number;
  source: string;
}

export interface ReviewSummary {
  team: string | null;
  coach: string | null;
  mentor: string | null;
  latestLead: Review | null;
  /** Latest lead/support review's answer to a question, newest first across reviews. */
  latest: (q: string) => { text: string; by: string; at: string } | null;
  foundation: Record<string, SkillScore | null>;
  scorecard: Record<string, SkillChange | null>;
  communication: SkillScore | null;
  concerns: { text: string; by: string; at: string }[];
  leadCount: number;
  peerCount: number;
}

export function summarize(reviews: Review[]): ReviewSummary {
  const leads = reviews.filter((r) => r.kind === "lead");
  const peers = reviews.filter((r) => r.kind === "peer");
  const newestFirst = [...leads].sort((a, b) => b.submitted_at.localeCompare(a.submitted_at));

  // Team, coach and mentor: from lead reviews of them, else from peer reviews in their team.
  const team = newestFirst[0]?.team ?? [...reviews].reverse().find((r) => r.team)?.team ?? null;
  const coach = newestFirst.find((r) => r.reviewer_role === "Primary Lead")?.reviewer ?? null;
  const mentor = newestFirst.find((r) => r.reviewer_role === "Support Lead")?.reviewer ?? null;

  const latest = (q: string) => {
    const r = newestFirst.find((x) => x.answers[q]);
    return r ? { text: r.answers[q], by: `${r.reviewer}${r.reviewer_role ? `, ${r.reviewer_role}` : ""}`, at: r.submitted_at } : null;
  };

  const avgOver = (rows: Review[], qs: string[]): SkillScore | null => {
    const vs = rows.map((r) => value(r, qs)).filter((v): v is number => v !== null);
    return vs.length ? { score: round1(vs.reduce((a, b) => a + b, 0) / vs.length), n: vs.length, source: qs.join(" · ") } : null;
  };

  const foundation: Record<string, SkillScore | null> = {};
  for (const [skill, qs] of Object.entries(FOUNDATION_MAP)) foundation[skill] = qs ? avgOver(reviews, qs) : null;

  // Scorecard: lead / support reviews over time, first review -> latest review.
  const oldestFirst = [...newestFirst].reverse();
  const scorecard: Record<string, SkillChange | null> = {};
  for (const [skill, qs] of Object.entries(SCORECARD_MAP)) {
    if (!qs) { scorecard[skill] = null; continue; }
    const pts = oldestFirst.map((r) => value(r, qs)).filter((v): v is number => v !== null);
    const source = qs === "level" ? "Technical skill compared with where they should be (Well below 1 … Well above 5)" : qs.join(" · ");
    scorecard[skill] = pts.length
      ? { before: pts.length > 1 ? round1(pts[0]) : null, after: round1(pts.at(-1)!), n: pts.length, source }
      : null;
  }

  const concerns: ReviewSummary["concerns"] = [];
  for (const r of reviews) {
    for (const q of ["Any concern about this person the Academy should know about?", "Anything else Academy staff should know"]) {
      const t = r.answers[q];
      if (t && !/^(no|none|nope|no\.?)$/i.test(t.trim())) concerns.push({ text: t, by: `${r.reviewer} (${r.kind === "lead" ? r.reviewer_role ?? "lead" : "peer"})`, at: r.submitted_at });
    }
  }

  return {
    team,
    coach,
    mentor,
    latestLead: newestFirst[0] ?? null,
    latest,
    foundation,
    scorecard,
    communication: avgOver(reviews, [Q.updates]),
    concerns,
    leadCount: leads.length,
    peerCount: peers.length,
  };
}
