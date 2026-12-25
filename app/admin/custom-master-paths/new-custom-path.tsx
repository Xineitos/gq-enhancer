"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createCustomMasterPath } from "./actions";

/** Name a new custom master path, then go straight to picking its tests and students. */
export default function NewCustomPath() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const res = await createCustomMasterPath(name);
      if (!res.ok) return setError(res.message);
      router.push(`/admin/custom-master-paths/${res.id}`);
    });
  }

  return (
    <form onSubmit={submit} className="bg-panel border border-line rounded-card p-4">
      <label htmlFor="cmp-name" className="text-[13px] font-semibold text-ink">New custom master path</label>
      <div className="mt-2 flex flex-col sm:flex-row gap-2">
        <input
          id="cmp-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Backend Final Assessment"
          maxLength={80}
          className="flex-1 min-w-0 h-10 px-4 rounded-control border border-line-input bg-subtle text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={pending || !name.trim()}
          className="h-10 px-5 rounded-tag text-sm font-semibold bg-primary hover:bg-primary-hover text-on-solid transition-colors disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      {error && <p className="text-xs text-danger mt-2">{error}</p>}
    </form>
  );
}
