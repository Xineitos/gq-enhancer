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
      className={`rounded-card border p-4 min-h-[20rem] transition-colors ${dragId ? "border-primary/30 bg-tint-active" : "border-line bg-subtle"}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 mb-3">
        <h3 className="text-sm font-semibold text-ink">{title} <span className="text-ink-muted font-normal">({list.length})</span></h3>
        <span className="text-[11px] text-ink-muted">{hint}</span>
      </div>
      <div className="space-y-2">
        {list.map((i) => (
          <div
            key={i.id}
            draggable
            onDragStart={() => setDragId(i.id)}
            onDragEnd={() => setDragId(null)}
            className="group rounded-control border border-line bg-subtle p-3 cursor-grab active:cursor-grabbing"
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
              <span className="font-mono text-[11px] text-ink-muted [overflow-wrap:anywhere]">{i.isNew ? "new" : i.id}</span>
              {i.fields.section && <span className="min-w-0 text-[11px] text-ink-soft truncate" title={i.fields.section}>{i.fields.section}</span>}
              {(i.isNew || i.edited || (!i.isNew && original.get(i.id) !== i.inPool)) && (
                <span className="text-[11px] font-semibold text-primary">● changed</span>
              )}
              <span className="ml-auto flex gap-1 opacity-60 group-hover:opacity-100">
                <button type="button" onClick={() => setEditing({ id: i.id, fields: i.fields })} className="text-[11px] text-primary hover:text-primary-hover px-1.5">Edit</button>
                <button type="button" onClick={() => move(i.id, !i.inPool)} className="text-[11px] text-primary hover:text-primary px-1.5">
                  {i.inPool ? "→ Bank" : "← Pool"}
                </button>
              </span>
            </div>
            <p className="text-xs text-ink line-clamp-2 break-words">{i.fields.question || <em className="text-ink-muted">No question text</em>}</p>
          </div>
        ))}
        {list.length === 0 && <p className="text-xs text-ink-soft py-6 text-center">Drop questions here</p>}
      </div>
    </div>
  );

  return (
    <div>
      {/* Toolbar */}
      <div className="sticky top-16 lg:top-0 z-20 -mx-2 px-2 py-3 mb-4 bg-ground flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setEditing({ id: null, fields: { ...EMPTY, options: ["", "", "", ""] } })} className="inline-flex items-center h-[39px] px-3 rounded-control border border-line bg-panel text-sm font-semibold text-ink hover:bg-subtle">
          + New question
        </button>
        <span className="text-sm text-ink-muted">{pending} pending change{pending === 1 ? "" : "s"}</span>
        <span className="ml-auto flex flex-wrap gap-2">
          <button type="button" disabled={pending === 0} onClick={() => { setItems(initialItems(rows)); setServerProblems([]); }} className="inline-flex items-center h-[39px] px-3 rounded-control border border-line bg-panel text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-40">
            Discard
          </button>
          <button type="button" disabled={pending === 0 || saving} onClick={submit} className="inline-flex items-center justify-center h-[39px] px-3 rounded-control text-sm font-semibold bg-primary hover:bg-primary-hover text-on-solid disabled:opacity-40">
            {saving ? "Saving..." : "Submit changes"}
          </button>
        </span>
      </div>

      {/* Check results */}
      {pending > 0 && (problems.length > 0 || serverProblems.length > 0) && (
        <div className="mb-4 rounded-card border border-danger/40 bg-danger-tint p-4">
          <p className="text-sm font-semibold text-danger mb-2">Fix these before submitting:</p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-danger">
            {[...problems, ...serverProblems].map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      )}
      {pending > 0 && problems.length === 0 && serverProblems.length === 0 && (
        <p className="mb-4 text-xs text-success">✓ Check passed — ready to submit.</p>
      )}

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {column("Pool", pool, true, "Live — students draw from these")}
        {column("Bank", bank, false, "Not live — drag into the pool to use")}
      </div>

      {/* Edit / create dialog */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4" onClick={() => setEditing(null)}>
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-card border border-line bg-panel p-4 sm:p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-ink [overflow-wrap:anywhere]">{editing.id === null ? "New question" : `Edit ${editing.id.startsWith("new-") ? "new question" : editing.id}`}</h3>
            {editing.id !== null && !editing.id.startsWith("new-") && (
              <p className="rounded-control border border-warning/40 bg-warning-tint px-3 py-2 text-xs text-warning">
                This changes the question for all students. Past test results keep the version they saw.
              </p>
            )}
            <label className="block">
              <span className="text-xs text-ink-muted">Lesson section</span>
              <input list="pool-sections" value={editing.fields.section} onChange={(e) => setEditing({ ...editing, fields: { ...editing.fields, section: e.target.value } })} className="mt-1 w-full min-h-11 rounded-control border border-line-input bg-panel px-3.5 py-2.5 text-[13px] text-ink" />
              <datalist id="pool-sections">{sections.map((s) => <option key={s} value={s} />)}</datalist>
            </label>
            <label className="block">
              <span className="text-xs text-ink-muted">Question</span>
              <textarea rows={2} value={editing.fields.question} onChange={(e) => setEditing({ ...editing, fields: { ...editing.fields, question: e.target.value } })} className="mt-1 w-full min-h-11 rounded-control border border-line-input bg-panel px-3.5 py-2.5 text-[13px] text-ink" />
            </label>
            <label className="block">
              <span className="text-xs text-ink-muted">Code (optional)</span>
              <textarea rows={4} value={editing.fields.code} onChange={(e) => setEditing({ ...editing, fields: { ...editing.fields, code: e.target.value } })} className="mt-1 w-full rounded-control border border-line-input bg-panel px-3.5 py-2.5 font-mono text-xs text-ink" />
            </label>
            <div className="space-y-2">
              <span className="text-xs text-ink-muted">Options — select the correct one</span>
              {editing.fields.options.map((opt, oi) => (
                <div key={oi} className="flex items-center gap-2">
                  <input type="radio" name="correct" checked={editing.fields.correct === oi} onChange={() => setEditing({ ...editing, fields: { ...editing.fields, correct: oi } })} className="accent-primary" />
                  <span className="font-mono text-xs text-ink-muted w-4">{String.fromCharCode(65 + oi)}</span>
                  <input
                    value={opt}
                    onChange={(e) => {
                      const options = [...editing.fields.options] as QuestionFields["options"];
                      options[oi] = e.target.value;
                      setEditing({ ...editing, fields: { ...editing.fields, options } });
                    }}
                    className="flex-1 min-w-0 rounded-control border border-line bg-ground px-3 py-2 text-sm text-ink"
                  />
                </div>
              ))}
            </div>
            <label className="block">
              <span className="text-xs text-ink-muted">Explanation</span>
              <textarea rows={3} value={editing.fields.explanation} onChange={(e) => setEditing({ ...editing, fields: { ...editing.fields, explanation: e.target.value } })} className="mt-1 w-full min-h-11 rounded-control border border-line-input bg-panel px-3.5 py-2.5 text-[13px] text-ink" />
            </label>
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="inline-flex items-center h-[39px] px-3 rounded-control border border-line bg-panel text-sm font-semibold text-ink hover:bg-subtle">Cancel</button>
              <button type="button" onClick={saveEdit} className="inline-flex items-center justify-center h-[39px] px-3 rounded-control text-sm font-semibold bg-primary hover:bg-primary-hover text-on-solid">
                {editing.id === null ? "Add to bank" : "Save (staged)"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
