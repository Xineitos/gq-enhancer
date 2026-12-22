"use client";

import { clearTestHistory, deleteAccount, setArchived } from "./actions";
import { useState, useTransition } from "react";

export default function UserActions({ userId, archived = false, isAdmin = false }: { userId: string; archived?: boolean; isAdmin?: boolean }) {
  const [clearing, startClear] = useTransition();
  const [deleting, startDelete] = useTransition();
  const [archiving, startArchive] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClear() {
    if (!confirm("Clear all test history for this user? This cannot be undone.")) return;
    startClear(() => clearTestHistory(userId));
  }

  function handleDelete() {
    if (!confirm("Permanently delete this account and all their data? This cannot be undone.")) return;
    startDelete(() => deleteAccount(userId));
  }

  function handleArchive() {
    const ok = archived
      ? confirm("Restore this student? They'll show in the Students list, Overview and Needs attention again.")
      : confirm(
          "Archive this student? They'll be hidden from the Students list, Overview and Needs attention. Their account and results are kept, and you can restore them any time."
        );
    if (!ok) return;
    setError(null);
    startArchive(async () => {
      const res = await setArchived(userId, !archived);
      if (!res.ok) setError(res.message);
    });
  }

  return (
    <div className="flex flex-col items-start sm:items-end gap-2">
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {/* Admins aren't students, so there's nothing to archive. */}
        {!isAdmin && (
          <button
            onClick={handleArchive}
            disabled={archiving}
            className="h-9 px-4 text-[13px] rounded-full border border-line text-ink hover:bg-subtle transition-colors disabled:opacity-50"
          >
            {archiving ? (archived ? "Restoring…" : "Archiving…") : archived ? "Restore student" : "Archive student"}
          </button>
        )}
        <button
          onClick={handleClear}
          disabled={clearing}
          className="h-9 px-4 text-[13px] rounded-full border border-primary/30 text-primary hover:bg-tint-active transition-colors disabled:opacity-50"
        >
          {clearing ? "Clearing…" : "Clear test history"}
        </button>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="h-9 px-4 text-[13px] rounded-full border border-danger/40 text-danger hover:bg-danger-tint transition-colors disabled:opacity-50"
        >
          {deleting ? "Deleting…" : "Delete account"}
        </button>
      </div>
      {error && (
        <p role="alert" className="max-w-sm text-[12.5px] text-danger sm:text-right">
          {error}
        </p>
      )}
    </div>
  );
}
