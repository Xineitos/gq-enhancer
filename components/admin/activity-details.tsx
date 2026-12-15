import type { TestActivity } from "@/lib/pools/activity";

// What the browser recorded while a test was answered (lib/pools/activity.ts, migration 022):
// counts plus a timeline. Shared by the admin master and topic test history pop-ups.

/** Things worth a look: leaving the page, copy/cut/paste, right-click, screenshot keys. */
export function activityFlags(a: Partial<TestActivity> | null | undefined): number {
  if (!a) return 0;
  return (a.left ?? 0) + (a.copy ?? 0) + (a.cut ?? 0) + (a.paste ?? 0) + (a.rightClick ?? 0) + (a.screenshot ?? 0);
}

/** True when anything at all was recorded for the attempt (even all zeros). */
export function activityRecorded(a: Partial<TestActivity> | null | undefined): boolean {
  return !!a && Object.keys(a).some((k) => k !== "startedAt" && k !== "submittedAt");
}

function duration(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m ${s % 60}s`;
  return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
}

/** Start to submit; null when either time is missing or unreadable. */
function timeOnTest(a: Partial<TestActivity> | null | undefined): number | null {
  const start = a?.startedAt ? Date.parse(a.startedAt) : NaN;
  const end = a?.submittedAt ? Date.parse(a.submittedAt) : NaN;
  return Number.isFinite(start) && Number.isFinite(end) && end >= start ? end - start : null;
}

const EVENT_LABEL: Record<string, string> = {
  left: "Left the page",
  back: "Came back",
  copy: "Copied",
  cut: "Cut",
  paste: "Pasted",
  rightClick: "Right-clicked",
  screenshot: "Screenshot key",
};

export default function ActivityDetails({ activity: a, tracked }: { activity: Partial<TestActivity> | null | undefined; tracked: boolean }) {
  if (!tracked) {
    return <p className="text-[13px] text-ink-muted">Activity tracking isn&apos;t switched on yet — run migration 022_test_activity.sql.</p>;
  }
  if (!activityRecorded(a)) {
    return <p className="text-[13px] text-ink-muted">No activity recorded for this attempt. It was taken before tracking was added, or nothing happened during it.</p>;
  }
  const onTest = timeOnTest(a);
  const stats = [
    ...(onTest != null ? [{ label: "Time on test", value: duration(onTest), warn: false }] : []),
    { label: "Left the page", value: a?.left ?? 0, warn: (a?.left ?? 0) > 0 },
    { label: "Time away", value: duration(a?.awayMs ?? 0), warn: (a?.awayMs ?? 0) > 0 },
    { label: "Copied", value: a?.copy ?? 0, warn: (a?.copy ?? 0) > 0 },
    { label: "Cut", value: a?.cut ?? 0, warn: (a?.cut ?? 0) > 0 },
    { label: "Pasted", value: a?.paste ?? 0, warn: (a?.paste ?? 0) > 0 },
    { label: "Right-clicks", value: a?.rightClick ?? 0, warn: (a?.rightClick ?? 0) > 0 },
    { label: "Screenshot keys", value: a?.screenshot ?? 0, warn: (a?.screenshot ?? 0) > 0 },
  ];
  const events = a?.events ?? [];
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-[14px] border px-3 py-2.5 ${s.warn ? "border-danger/25 bg-danger-tint" : "border-line bg-tint/40"}`}>
            <p className={`text-[18px] font-bold tabular-nums ${s.warn ? "text-danger" : "text-ink"}`}>{s.value}</p>
            <p className="text-[11px] text-ink-muted">{s.label}</p>
          </div>
        ))}
      </div>
      <div>
        <p className="mb-2 text-[12px] font-semibold text-ink">Timeline</p>
        {events.length === 0 ? (
          <p className="text-[12px] text-ink-muted">Nothing happened during the test.</p>
        ) : (
          <ol className="space-y-1">
            {events.map((e, i) => (
              <li key={i} className="flex items-center justify-between gap-3 rounded-[10px] px-2.5 py-1.5 text-[12px] odd:bg-tint/40">
                <span className={e.type === "back" ? "text-ink-muted" : "text-ink"}>
                  {EVENT_LABEL[e.type] ?? e.type}
                  {e.type === "back" && e.ms != null && <span className="text-ink-soft"> · away {duration(e.ms)}</span>}
                </span>
                <span className="text-ink-soft tabular-nums">{new Date(e.t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" })}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
      <p className="text-[11px] text-ink-soft leading-relaxed">
        Recorded by the browser while the test was open. Screenshot keys are counted only when the browser can see them (Print Screen, Cmd+Shift+3/4/5, Ctrl+Shift+Esc) — snipping tools, phone photos and screen recorders can&apos;t be detected, so treat this as a signal, not proof.
      </p>
    </div>
  );
}
