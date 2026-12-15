"use server";

// Test activity: counts of leaving the page, copy/cut/paste, right-click and screenshot keys while a
// pool test is being answered. The browser (components/use-test-activity.ts) sends small deltas;
// they are added to topic_test_sessions.activity (migration 022) for the admin "Details" view.

import { getAuthUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export interface ActivityEvent {
  /** ISO time */
  t: string;
  type: "left" | "back" | "copy" | "cut" | "paste" | "rightClick" | "screenshot";
  /** For "back": how long they were away */
  ms?: number;
}

export interface TestActivity {
  left: number;
  awayMs: number;
  copy: number;
  cut: number;
  paste: number;
  rightClick: number;
  screenshot: number;
  events: ActivityEvent[];
  /** Not stored in activity: the admin page adds the session's started/submitted times for "Time on test". */
  startedAt?: string | null;
  submittedAt?: string | null;
}

export type ActivityDelta = Omit<TestActivity, "events" | "startedAt" | "submittedAt"> & { events: ActivityEvent[] };

const COUNTS = ["left", "awayMs", "copy", "cut", "paste", "rightClick", "screenshot"] as const;
const TYPES = new Set<ActivityEvent["type"]>(["left", "back", "copy", "cut", "paste", "rightClick", "screenshot"]);
const MAX_EVENTS = 300;

export async function emptyActivity(): Promise<TestActivity> {
  return { left: 0, awayMs: 0, copy: 0, cut: 0, paste: 0, rightClick: 0, screenshot: 0, events: [] };
}

/** Add a delta to the signed-in student's own open test session. Best effort: never throws. */
export async function recordTestActivity(sessionId: string, delta: ActivityDelta): Promise<{ ok: boolean }> {
  try {
    const user = await getAuthUser();
    if (!user || typeof sessionId !== "string") return { ok: false };
    const admin = createAdminClient();
    const { data: session, error } = await admin
      .from("topic_test_sessions")
      .select("id, activity, submitted_at")
      .eq("id", sessionId)
      .eq("user_id", user.id)
      .maybeSingle();
    // Missing column (migration 022 not run yet) or not their session: quietly ignore.
    if (error || !session || session.submitted_at) return { ok: false };

    const cur = { ...(await emptyActivity()), ...((session.activity as Partial<TestActivity>) ?? {}) };
    for (const k of COUNTS) {
      const add = Number(delta?.[k]);
      // Sane bounds so a tampered request can't write nonsense (a delta covers a few seconds).
      if (Number.isFinite(add) && add > 0) cur[k] += Math.min(Math.round(add), k === "awayMs" ? 6 * 60 * 60 * 1000 : 500);
    }
    const events = Array.isArray(delta?.events) ? delta.events : [];
    for (const e of events.slice(0, 100)) {
      if (!e || !TYPES.has(e.type) || typeof e.t !== "string" || Number.isNaN(Date.parse(e.t))) continue;
      cur.events.push(e.type === "back" && Number.isFinite(e.ms) ? { t: e.t, type: e.type, ms: Math.max(0, Math.round(e.ms!)) } : { t: e.t, type: e.type });
    }
    if (cur.events.length > MAX_EVENTS) cur.events = cur.events.slice(-MAX_EVENTS);

    const { error: upErr } = await admin.from("topic_test_sessions").update({ activity: cur }).eq("id", sessionId).is("submitted_at", null);
    return { ok: !upErr };
  } catch {
    return { ok: false };
  }
}
