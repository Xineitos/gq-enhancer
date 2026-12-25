"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteCustomMasterPath, saveCustomMasterPath } from "../actions";

export interface PickerTest {
  key: string; // "pathId:domainSlug"
  pathId: string;
  domainSlug: string;
  name: string;
  topics: number;
  /** Master pool stocked for all attempts */
  ready: boolean;
}

export interface PickerGroup {
  pathId: string;
  label: string;
  text: string;
  custom: boolean;
  tests: PickerTest[];
}

export interface StudentOption {
  id: string;
  email: string;
  name: string | null;
  admin: boolean;
}

interface Initial {
  name: string;
  description: string;
  tests: string[];
  studentIds: string[];
}

const input =
  "w-full h-10 px-3 rounded-control border border-line-input bg-panel text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:border-primary";

/** Edit a custom master path: name, description, ordered master tests and assigned students. */
export default function CustomPathEditor({
  id,
  initial,
  groups,
  students,
}: {
  id: string;
  initial: Initial;
  groups: PickerGroup[];
  students: StudentOption[];
}) {
  const router = useRouter();
  const [name, setName] = useState(initial.name);
  const [description, setDescription] = useState(initial.description);
  const [tests, setTests] = useState<string[]>(initial.tests);
  const [studentIds, setStudentIds] = useState<Set<string>>(new Set(initial.studentIds));
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState(initial);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  const byKey = useMemo(() => new Map(groups.flatMap((g) => g.tests.map((t) => [t.key, { test: t, group: g }] as const))), [groups]);
  const dirty =
    name !== saved.name ||
    description !== saved.description ||
    tests.join("|") !== saved.tests.join("|") ||
    [...studentIds].sort().join("|") !== [...saved.studentIds].sort().join("|");

  const toggleTest = (key: string) =>
    setTests((t) => (t.includes(key) ? t.filter((k) => k !== key) : [...t, key]));
  const move = (i: number, dir: -1 | 1) =>
    setTests((t) => {
      const j = i + dir;
      if (j < 0 || j >= t.length) return t;
      const next = [...t];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  const toggleStudent = (uid: string) =>
    setStudentIds((s) => {
      const next = new Set(s);
      if (next.has(uid)) next.delete(uid);
      else next.add(uid);
      return next;
    });

  const q = query.trim().toLowerCase();
  const shownStudents = students.filter((s) => !q || s.email.toLowerCase().includes(q) || (s.name ?? "").toLowerCase().includes(q));

  function save() {
    setMessage(null);
    start(async () => {
      const res = await saveCustomMasterPath(id, {
        name,
        description,
        tests: tests.map((k) => {
          const [pathId, domainSlug] = k.split(":");
          return { pathId, domainSlug };
        }),
        studentIds: [...studentIds],
      });
      if (!res.ok) return setMessage({ ok: false, text: res.message });
      setSaved({ name, description, tests, studentIds: [...studentIds] });
      setMessage({ ok: true, text: "Saved" });
      router.refresh();
    });
  }

  function remove() {
    if (!window.confirm(`Delete "${saved.name}"? Students lose this path. Their master test results are kept.`)) return;
    start(async () => {
      const res = await deleteCustomMasterPath(id);
      if (!res.ok) return setMessage({ ok: false, text: res.message });
      router.push("/admin/custom-master-paths");
    });
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Name and description */}
      <section className="bg-panel border border-line rounded-card p-4 sm:p-5 space-y-4">
        <div>
          <label htmlFor="cmp-name" className="text-xs font-semibold text-ink-muted">Name</label>
          <input id="cmp-name" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} className={`${input} mt-1 text-base font-semibold`} />
        </div>
        <div>
          <label htmlFor="cmp-desc" className="text-xs font-semibold text-ink-muted">Description for students (optional)</label>
          <input
            id="cmp-desc"
            value={description}
            maxLength={200}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Final assessment for the backend cohort"
            className={`${input} mt-1`}
          />
        </div>
      </section>

      {/* Chosen tests, in order */}
      <section className="bg-panel border border-line rounded-card">
        <div className="px-4 sm:px-5 py-4 border-b border-line">
          <p className="text-sm font-bold text-ink">Master tests in this path</p>
          <p className="text-xs text-ink-muted mt-0.5">Students see them in this order. Pick tests from the list below.</p>
        </div>
        {tests.length === 0 ? (
          <p className="px-5 py-6 text-sm text-ink-muted">No master tests picked yet.</p>
        ) : (
          <ol className="divide-y divide-line">
            {tests.map((key, i) => {
              const item = byKey.get(key);
              return (
                <li key={key} className="flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-tint text-primary text-[11px] font-semibold flex items-center justify-center">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink [overflow-wrap:anywhere] sm:truncate">{item?.test.name ?? "Removed master test"}</p>
                    <p className={`text-xs ${item?.group.text ?? "text-ink-muted"}`}>
                      {item?.group.label ?? key}
                      {item && !item.test.ready && <span className="text-warning"> · not available yet (questions not added)</span>}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up" className="w-8 h-8 rounded-control border border-line text-ink-muted hover:text-ink disabled:opacity-30">↑</button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === tests.length - 1} aria-label="Move down" className="w-8 h-8 rounded-control border border-line text-ink-muted hover:text-ink disabled:opacity-30">↓</button>
                    <button type="button" onClick={() => toggleTest(key)} aria-label="Remove" className="w-8 h-8 rounded-control border border-line text-ink-muted hover:text-danger">×</button>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* Picker */}
      <section className="bg-panel border border-line rounded-card">
        <div className="px-4 sm:px-5 py-4 border-b border-line">
          <p className="text-sm font-bold text-ink">Add master tests</p>
          <p className="text-xs text-ink-muted mt-0.5">Every master test on the site, by learning path. Tick to add, untick to remove.</p>
        </div>
        <div className="divide-y divide-line">
          {groups.map((g) => (
            <details key={g.pathId} className="group" open={g.tests.some((t) => tests.includes(t.key))}>
              <summary className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 sm:px-5 py-3 cursor-pointer list-none hover:bg-subtle">
                <span className={`min-w-0 text-sm font-semibold ${g.text}`}>
                  {g.label}
                  {g.custom && <span className="ml-2 text-[11px] font-medium text-ink-muted">Custom course</span>}
                </span>
                <span className="text-xs text-ink-muted">
                  {g.tests.filter((t) => tests.includes(t.key)).length > 0 && (
                    <span className="text-primary font-semibold mr-2">{g.tests.filter((t) => tests.includes(t.key)).length} picked</span>
                  )}
                  {g.tests.length} test{g.tests.length === 1 ? "" : "s"} <span className="inline-block transition-transform group-open:rotate-90">›</span>
                </span>
              </summary>
              <div className="px-4 sm:px-5 pb-3 space-y-1">
                {g.tests.map((t) => (
                  // Phones: the topic count and "not available" note wrap under the test name.
                  <label key={t.key} className="flex flex-wrap items-center gap-x-3 gap-y-0.5 py-1.5 cursor-pointer">
                    <input type="checkbox" checked={tests.includes(t.key)} onChange={() => toggleTest(t.key)} className="shrink-0 accent-[var(--color-primary)] w-4 h-4" />
                    <span className="min-w-0 text-sm text-ink [overflow-wrap:anywhere]">{t.name}</span>
                    <span className="text-xs text-ink-muted">{t.topics} topics</span>
                    {!t.ready && <span className="text-xs text-warning">not available yet</span>}
                  </label>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Students */}
      <section className="bg-panel border border-line rounded-card">
        <div className="px-4 sm:px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-ink">Students</p>
            <p className="text-xs text-ink-muted mt-0.5">{studentIds.size} picked · Only these students see this path. Admins always see it.</p>
          </div>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or email" className={`${input} sm:w-64`} />
        </div>
        <div className="max-h-96 overflow-y-auto divide-y divide-line">
          {shownStudents.map((s) => (
            <label key={s.id} className="flex items-center gap-3 px-4 sm:px-5 py-2.5 cursor-pointer hover:bg-subtle">
              <input type="checkbox" checked={studentIds.has(s.id)} onChange={() => toggleStudent(s.id)} className="shrink-0 accent-[var(--color-primary)] w-4 h-4" />
              <span className="min-w-0">
                <span className="block text-sm text-ink [overflow-wrap:anywhere] sm:truncate" title={s.name ?? s.email}>{s.name ?? s.email}</span>
                {s.name && <span className="block text-xs text-ink-muted [overflow-wrap:anywhere] sm:truncate" title={s.email}>{s.email}</span>}
              </span>
              {s.admin && <span className="ml-auto shrink-0 text-[11px] text-ink-muted">Admin</span>}
            </label>
          ))}
          {shownStudents.length === 0 && <p className="px-5 py-6 text-sm text-ink-muted">No matching users.</p>}
        </div>
      </section>

      <button type="button" onClick={remove} disabled={pending} className="text-sm text-danger hover:underline disabled:opacity-50">
        Delete this custom master path
      </button>

      {/* Save bar */}
      <div className="fixed bottom-0 inset-x-0 border-t border-line bg-panel/95 backdrop-blur z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
          {message && !message.ok ? (
            <p className="min-w-0 text-sm text-danger break-words">{message.text}</p>
          ) : dirty ? (
            <p className="text-sm text-ink-muted">Unsaved changes</p>
          ) : (
            message?.ok && <p className="text-sm text-success">{message.text}</p>
          )}
          <button
            type="button"
            onClick={save}
            disabled={pending || !dirty || !name.trim()}
            className="shrink-0 h-10 px-6 rounded-tag text-sm font-medium bg-primary hover:bg-primary-hover text-on-solid transition-colors disabled:opacity-50"
          >
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
