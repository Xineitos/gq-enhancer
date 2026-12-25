"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { setArchived } from "./actions";
import type { DuplicateOf } from "@/lib/admin/duplicate-of";

interface Self {
  id: string;
  tests: number;
  admin: boolean;
  createdAt: string;
}

/**
 * Which of the pair to archive: the one with fewer tests; when neither has any, the newer one. When both
 * have tests nobody is suggested (results can't be merged, so the admin compares them first). Admin
 * accounts are never archived: archive is for students.
 */
function spareOf(self: Self, other: DuplicateOf): "self" | "other" | null {
  const spare =
    self.tests !== other.tests ? (self.tests < other.tests ? "self" : "other")
    : self.tests === 0 ? (self.createdAt > other.createdAt ? "self" : "other")
    : null;
  if (spare === "self" && self.admin) return null;
  if (spare === "other" && other.admin) return null;
  return spare;
}

const plural = (n: number) => `${n} test${n === 1 ? "" : "s"}`;

/**
 * "Possible duplicate of …" on a student's page (UX audit A10), with the safe fix: archive the spare
 * account. Results are never merged: they span test results, question history, sessions, lessons, path
 * overrides and custom paths, and a merge couldn't be undone. Archiving can.
 */
export default function DuplicateNote({ self, others }: { self: Self; others: DuplicateOf[] }) {
  const [pending, start] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function archive(id: string, label: string) {
    if (!confirm(`Archive ${label}? It drops out of the Students list, Overview and Needs attention. The account and its results are kept, and you can restore it any time.`)) return;
    setError(null);
    setBusy(id);
    start(async () => {
      const res = await setArchived(id, true);
      if (!res.ok) setError(res.message);
      setBusy(null);
    });
  }

  return (
    <div className="mt-4 rounded-control border border-warning/30 bg-warning-tint px-4 py-3 text-[13px] text-ink-muted space-y-2.5">
      {others.map((o) => {
        const spare = spareOf(self, o);
        const otherLabel = o.name ? `${o.name} (${o.email})` : o.email;
        return (
          <div key={o.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="min-w-0 [overflow-wrap:anywhere]">
              <span className="font-semibold text-warning">Possible duplicate of </span>
              <Link href={`/admin/users/${o.id}`} className="font-semibold text-ink hover:underline">
                {o.name ?? o.email}
              </Link>
              {o.name && <> ({o.email})</>} — {o.reason}. That account: {o.admin ? "admin, " : ""}
              {plural(o.tests)}; this one: {plural(self.tests)}.
              {spare === null && (self.tests > 0 && o.tests > 0
                ? " Both have results, and results can't be merged — compare them before archiving either."
                : " Admin accounts aren't archived.")}
            </p>
            {spare && (
              <button
                type="button"
                onClick={() => archive(spare === "self" ? self.id : o.id, spare === "self" ? "this account" : otherLabel)}
                disabled={pending}
                title={spare === "self" ? "Archive this account: the other one has more tests" : `Archive ${otherLabel}: it has fewer tests`}
                className="shrink-0 h-9 px-4 text-[13px] rounded-full border border-line bg-panel text-ink hover:bg-subtle transition-colors disabled:opacity-50"
              >
                {busy === (spare === "self" ? self.id : o.id) ? "Archiving…" : spare === "self" ? "Archive this duplicate" : "Archive the other account"}
              </button>
            )}
          </div>
        );
      })}
      {error && (
        <p role="alert" className="text-[12.5px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
