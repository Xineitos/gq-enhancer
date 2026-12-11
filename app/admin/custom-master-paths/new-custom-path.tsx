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
    <form onSubmit={submit} className="bg-panel border border-line rounded-card p-5">
      <label htmlFor="cmp-name" className="text-sm font-bold text-ink">New custom master path</label>
      <div className="mt-3 flex flex-col sm:flex-row gap-2">
        <input
          id="cmp-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Backend Final Assessment"
          maxLength={80}
          className="flex-1 h-10 px-3 rounded-control border border-line-input bg-panel text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={pending || !name.trim()}
          className="h-10 px-5 rounded-tag text-sm font-medium bg-primary hover:bg-primary-hover text-on-solid transition-colors disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      {error && <p className="text-xs text-danger mt-2">{error}</p>}
    </form>
  );
}
