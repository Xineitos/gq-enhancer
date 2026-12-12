"use client";

import { clearTestHistory, deleteAccount } from "./actions";
import { useTransition } from "react";

export default function UserActions({ userId }: { userId: string }) {
  const [clearing, startClear] = useTransition();
  const [deleting, startDelete] = useTransition();

  function handleClear() {
    if (!confirm("Clear all test history for this user? This cannot be undone.")) return;
    startClear(() => clearTestHistory(userId));
  }

  function handleDelete() {
    if (!confirm("Permanently delete this account and all their data? This cannot be undone.")) return;
    startDelete(() => deleteAccount(userId));
  }

  return (
    <div className="flex gap-3">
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
  );
}
