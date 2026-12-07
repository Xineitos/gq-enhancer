"use client";

import { useMemo, useState } from "react";
import { savePoolChanges } from "@/lib/pools/admin-actions";
import { duplicateProblems, poolSizeProblem, questionProblems, type QuestionFields } from "@/lib/pools/validation";

export interface EditorRow {
  id: string;
  status: "draft" | "active";
  fields: QuestionFields;
}

interface Item {
  id: string;          // real id, or "new-N" for unsaved questions
  isNew: boolean;
  inPool: boolean;
  edited: boolean;
  fields: QuestionFields;
}

const EMPTY: QuestionFields = { question: "", code: "", options: ["", "", "", ""], correct: 0, explanation: "", section: "" };

function initialItems(rows: EditorRow[]): Item[] {
  return rows.map((r) => ({ id: r.id, isNew: false, inPool: r.status === "active", edited: false, fields: r.fields }));
}

/** Staged editor for one topic pool: Pool vs Bank columns, drag/drop, create/edit, validate, submit. */
export default function PoolEditor({ subject, topic, rows }: { subject: string; topic: string; rows: EditorRow[] }) {
  const [items, setItems] = useState<Item[]>(() => initialItems(rows));
  const [dragId, setDragId] = useState<string | null>(null);
  const [editing, setEditing] = useState<{ id: string | null; fields: QuestionFields } | null>(null);
  const [serverProblems, setServerProblems] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [newCount, setNewCount] = useState(0);

  const original = useMemo(() => new Map(rows.map((r) => [r.id, r.status === "active"])), [rows]);
  const sections = useMemo(() => [...new Set(items.map((i) => i.fields.section).filter(Boolean))], [items]);
  const pool = items.filter((i) => i.inPool);
  const bank = items.filter((i) => !i.inPool);
  const label = (i: Item) => (i.isNew ? `New question (${i.fields.question.slice(0, 30) || "untitled"})` : i.id);

  const pending =
    items.filter((i) => i.isNew).length +
    items.filter((i) => i.edited && !i.isNew).length +
    items.filter((i) => !i.isNew && original.get(i.id) !== i.inPool).length;

  const problems = useMemo(() => {
    const p: string[] = [];
    items.filter((i) => i.isNew || i.edited).forEach((i) => p.push(...questionProblems(i.fields, label(i))));
    const size = poolSizeProblem(pool.length);
    if (size) p.push(size);
    p.push(...duplicateProblems(pool.map((i) => ({ label: label(i), question: i.fields.question, code: i.fields.code }))));
    return p;
  }, [items, pool]);

  const move = (id: string, inPool: boolean) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, inPool } : i)));

  function saveEdit() {
    if (!editing) return;
    if (editing.id === null) {
      const id = `new-${newCount + 1}`;
      setNewCount((n) => n + 1);
      setItems((prev) => [...prev, { id, isNew: true, inPool: false, edited: true, fields: editing.fields }]);
    } else {
      setItems((prev) => prev.map((i) => (i.id === editing.id ? { ...i, fields: editing.fields, edited: true } : i)));
    }
    setEditing(null);
  }

  async function submit() {
    setServerProblems([]);
    if (problems.length) return;
    setSaving(true);
    const res = await savePoolChanges(subject, topic, {
      pool: items.filter((i) => !i.isNew && i.inPool).map((i) => i.id),
      edits: Object.fromEntries(items.filter((i) => !i.isNew && i.edited).map((i) => [i.id, i.fields])),
      creates: items.filter((i) => i.isNew).map((i) => ({ tempId: i.id, fields: i.fields, inPool: i.inPool })),
    });
    setSaving(false);
    if (res.ok) window.location.reload();
    else setServerProblems(res.problems);
  }

  const column = (title: string, list: Item[], toPool: boolean, hint: string) => (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => { if (dragId) move(dragId, toPool); setDragId(null); }}
      className={`rounded-2xl border p-4 min-h-[20rem] transition-colors ${dragId ? "border-orange-400/40 bg-orange-400/5" : "border-white/10 bg-gray-800/20"}`}
    >
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="text-sm font-semibold text-white">{title} <span className="text-gray-500 font-normal">({list.length})</span></h3>
        <span className="text-[11px] text-gray-500">{hint}</span>
      </div>
      <div className="space-y-2">
        {list.map((i) => (
          <div
            key={i.id}
            draggable
            onDragStart={() => setDragId(i.id)}
            onDragEnd={() => setDragId(null)}
            className="group rounded-lg border border-white/10 bg-gray-900/60 p-3 cursor-grab active:cursor-grabbing"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[11px] text-gray-500">{i.isNew ? "new" : i.id}</span>
              {i.fields.section && <span className="text-[11px] text-gray-600 truncate">{i.fields.section}</span>}
              {(i.isNew || i.edited || (!i.isNew && original.get(i.id) !== i.inPool)) && (
                <span className="text-[10px] font-semibold text-orange-300">● changed</span>
              )}
              <span className="ml-auto flex gap-1 opacity-60 group-hover:opacity-100">
                <button type="button" onClick={() => setEditing({ id: i.id, fields: i.fields })} className="text-[11px] text-gray-300 hover:text-white px-1.5">Edit</button>
                <button type="button" onClick={() => move(i.id, !i.inPool)} className="text-[11px] text-orange-300 hover:text-orange-200 px-1.5">
                  {i.inPool ? "→ Bank" : "← Pool"}
                </button>
              </span>
            </div>
            <p className="text-xs text-gray-200 line-clamp-2">{i.fields.question || <em className="text-gray-500">No question text</em>}</p>
          </div>
        ))}
        {list.length === 0 && <p className="text-xs text-gray-600 py-6 text-center">Drop questions here</p>}
      </div>
    </div>
  );

  return (
    <div>
      {/* Toolbar */}
      <div className="sticky top-16 z-20 -mx-2 px-2 py-3 mb-4 bg-gray-950/90 backdrop-blur flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setEditing({ id: null, fields: { ...EMPTY, options: ["", "", "", ""] } })} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/5">
          + New question
        </button>
        <span className="text-sm text-gray-400">{pending} pending change{pending === 1 ? "" : "s"}</span>
        <span className="ml-auto flex gap-2">
          <button type="button" disabled={pending === 0} onClick={() => { setItems(initialItems(rows)); setServerProblems([]); }} className="rounded-full px-4 py-2 text-sm text-gray-400 hover:text-white disabled:opacity-40">
            Discard
          </button>
          <button type="button" disabled={pending === 0 || saving} onClick={submit} className="rounded-full bg-orange-400 hover:bg-orange-300 px-5 py-2 text-sm font-semibold text-gray-950 disabled:opacity-40">
            {saving ? "Saving..." : "Submit changes"}
          </button>
        </span>
      </div>

      {/* Check results */}
      {pending > 0 && (problems.length > 0 || serverProblems.length > 0) && (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/5 p-4">
          <p className="text-sm font-semibold text-red-300 mb-2">Fix these before submitting:</p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-red-200">
            {[...problems, ...serverProblems].map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      )}
      {pending > 0 && problems.length === 0 && serverProblems.length === 0 && (
        <p className="mb-4 text-xs text-green-400">✓ Check passed — ready to submit.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {column("Pool", pool, true, "Live — students draw from these")}
        {column("Bank", bank, false, "Not live — drag into the pool to use")}
      </div>

      {/* Edit / create dialog */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setEditing(null)}>
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-gray-900 p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-white">{editing.id === null ? "New question" : `Edit ${editing.id.startsWith("new-") ? "new question" : editing.id}`}</h3>
            {editing.id !== null && !editing.id.startsWith("new-") && (
              <p className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
                This changes the question for all students. Past test results keep the version they saw.
              </p>
            )}
            <label className="block">
              <span className="text-xs text-gray-400">Lesson section</span>
              <input list="pool-sections" value={editing.fields.section} onChange={(e) => setEditing({ ...editing, fields: { ...editing.fields, section: e.target.value } })} className="mt-1 w-full rounded-lg border border-white/10 bg-gray-950 px-3 py-2 text-sm text-white" />
              <datalist id="pool-sections">{sections.map((s) => <option key={s} value={s} />)}</datalist>
            </label>
            <label className="block">
              <span className="text-xs text-gray-400">Question</span>
              <textarea rows={2} value={editing.fields.question} onChange={(e) => setEditing({ ...editing, fields: { ...editing.fields, question: e.target.value } })} className="mt-1 w-full rounded-lg border border-white/10 bg-gray-950 px-3 py-2 text-sm text-white" />
            </label>
            <label className="block">
              <span className="text-xs text-gray-400">Code (optional)</span>
              <textarea rows={4} value={editing.fields.code} onChange={(e) => setEditing({ ...editing, fields: { ...editing.fields, code: e.target.value } })} className="mt-1 w-full rounded-lg border border-white/10 bg-gray-950 px-3 py-2 font-mono text-xs text-white" />
            </label>
            <div className="space-y-2">
              <span className="text-xs text-gray-400">Options — select the correct one</span>
              {editing.fields.options.map((opt, oi) => (
                <div key={oi} className="flex items-center gap-2">
                  <input type="radio" name="correct" checked={editing.fields.correct === oi} onChange={() => setEditing({ ...editing, fields: { ...editing.fields, correct: oi } })} className="accent-orange-400" />
                  <span className="font-mono text-xs text-gray-500 w-4">{String.fromCharCode(65 + oi)}</span>
                  <input
                    value={opt}
                    onChange={(e) => {
                      const options = [...editing.fields.options] as QuestionFields["options"];
                      options[oi] = e.target.value;
                      setEditing({ ...editing, fields: { ...editing.fields, options } });
                    }}
                    className="flex-1 rounded-lg border border-white/10 bg-gray-950 px-3 py-2 text-sm text-white"
                  />
                </div>
              ))}
            </div>
            <label className="block">
              <span className="text-xs text-gray-400">Explanation</span>
              <textarea rows={3} value={editing.fields.explanation} onChange={(e) => setEditing({ ...editing, fields: { ...editing.fields, explanation: e.target.value } })} className="mt-1 w-full rounded-lg border border-white/10 bg-gray-950 px-3 py-2 text-sm text-white" />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-full px-4 py-2 text-sm text-gray-400 hover:text-white">Cancel</button>
              <button type="button" onClick={saveEdit} className="rounded-full bg-orange-400 hover:bg-orange-300 px-5 py-2 text-sm font-semibold text-gray-950">
                {editing.id === null ? "Add to bank" : "Save (staged)"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
