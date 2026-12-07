"use client";

import { useState } from "react";
import PoolQuestionCard, { type PoolQuestionView } from "@/components/admin/pool-question-card";
import { resetStudentPool, saveStudentPoolChanges } from "@/lib/pools/admin-actions";
import { studentAvailableProblem } from "@/lib/pools/validation";

interface Props {
  userId: string;
  subject: string;
  topic: string;
  questions: PoolQuestionView[]; // active pool + drafts in this topic
  taken: Record<string, string>; // question id → submitted_at
  blocked: string[];
  extras: string[];
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

function toggle(set: Set<string>, id: string) {
  const next = new Set(set);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

/** Per-student staged pool changes (unblock / block / extra) plus resets, with the sets-of-10 check. */
export default function StudentPoolEditor({ userId, subject, topic, questions, taken, blocked, extras }: Props) {
  const [unblockTaken, setUnblockTaken] = useState(new Set<string>());
  const [block, setBlock] = useState(new Set<string>());
  const [unblock, setUnblock] = useState(new Set<string>());
  const [addExtra, setAddExtra] = useState(new Set<string>());
  const [removeExtra, setRemoveExtra] = useState(new Set<string>());
  const [problems, setProblems] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const origBlocked = new Set(blocked);
  const origExtras = new Set(extras);
  const isExtra = (id: string) => (origExtras.has(id) && !removeExtra.has(id)) || addExtra.has(id);
  const isTaken = (id: string) => !!taken[id] && !unblockTaken.has(id);
  const isBlocked = (id: string) => (origBlocked.has(id) && !unblock.has(id)) || block.has(id);

  const main = questions.filter((q) => q.status === "active" || isExtra(q.id));
  const bank = questions.filter((q) => q.status !== "active" && !isExtra(q.id));
  const available = main.filter((q) => !isTaken(q.id) && !isBlocked(q.id)).length;
  const pending = unblockTaken.size + block.size + unblock.size + addExtra.size + removeExtra.size;
  const sizeProblem = studentAvailableProblem(available);

  function discard() {
    setUnblockTaken(new Set()); setBlock(new Set()); setUnblock(new Set()); setAddExtra(new Set()); setRemoveExtra(new Set()); setProblems([]);
  }

  async function submit() {
    setBusy(true);
    const res = await saveStudentPoolChanges(userId, subject, topic, {
      unblockTaken: [...unblockTaken], block: [...block], unblock: [...unblock], addExtra: [...addExtra], removeExtra: [...removeExtra],
    });
    setBusy(false);
    if (res.ok) window.location.reload();
    else setProblems(res.problems);
  }

  async function reset(scope: "topic" | "all") {
    const msg = scope === "topic" ? "Reset this student's used questions for this topic?" : "Reset this student's used questions for EVERY topic?";
    if (!confirm(msg)) return;
    setBusy(true);
    const res = await resetStudentPool(userId, scope, subject, topic);
    setBusy(false);
    if (res.ok) window.location.reload();
    else setProblems(res.problems);
  }

  const btn = "text-[11px] rounded-full border border-white/15 px-2.5 py-0.5 text-gray-200 hover:bg-white/5";

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-gray-800/20 px-4 py-3">
        <span className="text-sm text-gray-300">
          Available after changes: <span className={sizeProblem ? "text-red-400 font-semibold" : "text-white font-semibold"}>{available}</span>
        </span>
        <span className="text-xs text-gray-500">{pending} pending</span>
        <span className="ml-auto flex flex-wrap gap-2">
          <button type="button" onClick={() => reset("topic")} disabled={busy} className="rounded-full px-3 py-1.5 text-xs text-gray-400 hover:text-white">Reset topic</button>
          <button type="button" onClick={() => reset("all")} disabled={busy} className="rounded-full px-3 py-1.5 text-xs text-gray-400 hover:text-white">Reset all topics</button>
          <button type="button" onClick={discard} disabled={pending === 0} className="rounded-full px-3 py-1.5 text-xs text-gray-400 hover:text-white disabled:opacity-40">Discard</button>
          <button type="button" onClick={submit} disabled={pending === 0 || !!sizeProblem || busy} className="rounded-full bg-orange-400 hover:bg-orange-300 px-4 py-1.5 text-xs font-semibold text-gray-950 disabled:opacity-40">
            {busy ? "Saving..." : "Submit changes"}
          </button>
        </span>
      </div>
      {pending > 0 && sizeProblem && <p className="mb-4 text-xs text-red-300">{sizeProblem}</p>}
      {problems.length > 0 && (
        <ul className="mb-4 list-disc pl-5 text-xs text-red-300">{problems.map((p) => <li key={p}>{p}</li>)}</ul>
      )}

      <div className="space-y-3">
        {main.map((q) => {
          const t = isTaken(q.id), b = isBlocked(q.id), x = isExtra(q.id);
          const note = t ? `Taken ${fmt(taken[q.id])}` : b ? "Blocked" : x ? "Extra for this student" : undefined;
          const actions = (
            <>
              {taken[q.id] && (
                <button type="button" className={btn} onClick={() => setUnblockTaken(toggle(unblockTaken, q.id))}>
                  {unblockTaken.has(q.id) ? "Undo" : "Unblock"}
                </button>
              )}
              {!t && origBlocked.has(q.id) && (
                <button type="button" className={btn} onClick={() => setUnblock(toggle(unblock, q.id))}>{unblock.has(q.id) ? "Undo" : "Unblock"}</button>
              )}
              {!t && !origBlocked.has(q.id) && (
                <button type="button" className={btn} onClick={() => setBlock(toggle(block, q.id))}>{block.has(q.id) ? "Undo" : "Block"}</button>
              )}
              {origExtras.has(q.id) && (
                <button type="button" className={btn} onClick={() => setRemoveExtra(toggle(removeExtra, q.id))}>{removeExtra.has(q.id) ? "Undo" : "Remove extra"}</button>
              )}
              {addExtra.has(q.id) && (
                <button type="button" className={btn} onClick={() => setAddExtra(toggle(addExtra, q.id))}>Undo</button>
              )}
            </>
          );
          return <PoolQuestionCard key={q.id} q={q} greyed={t || b} note={note} actions={actions} />;
        })}
      </div>

      {bank.length > 0 && (
        <div className="mt-8">
          <h4 className="text-sm font-semibold text-white mb-1">Bank questions</h4>
          <p className="text-xs text-gray-500 mb-3">Not in the pool. Give one to this student to add it to their questions only.</p>
          <div className="space-y-3">
            {bank.map((q) => (
              <PoolQuestionCard
                key={q.id}
                q={q}
                actions={<button type="button" className={btn} onClick={() => setAddExtra(toggle(addExtra, q.id))}>Give to student</button>}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
