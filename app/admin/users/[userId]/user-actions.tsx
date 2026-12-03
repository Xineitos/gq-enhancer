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
        className="px-4 py-2 text-sm rounded-xl border border-orange-500/30 text-orange-400 hover:bg-orange-500/10 transition-colors disabled:opacity-50"
      >
        {clearing ? "Clearing..." : "Clear Test History"}
      </button>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="px-4 py-2 text-sm rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50"
      >
        {deleting ? "Deleting..." : "Delete Account"}
      </button>
    </div>
  );
}
