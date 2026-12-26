"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { linkReviews } from "./actions";

/** Pick whose feedback reviews belong to this student when the names on the forms don't match. */
export default function LinkReviews({ userId, people, linked }: { userId: string; people: string[]; linked: boolean }) {
  const [person, setPerson] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const run = (p: string | null) =>
    start(async () => {
      const r = await linkReviews(userId, p);
      if (!r.ok) setError(r.message);
      else {
        setError(null);
        setPerson("");
        router.refresh();
      }
    });
  return (
    <div className="flex flex-wrap items-center gap-2 text-[12px]">
      {people.length > 0 && (
        <>
          <select
            value={person}
            onChange={(e) => setPerson(e.target.value)}
            className="rounded-control border border-line bg-panel px-2.5 py-1.5 text-[12px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
            aria-label="Name on the feedback forms"
          >
            <option value="">Link reviews for…</option>
            {people.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <button
            type="button"
            disabled={!person || pending}
            onClick={() => run(person)}
            className="rounded-control bg-primary px-3 py-1.5 font-medium text-on-solid disabled:opacity-40"
          >
            {pending ? "Linking…" : "Link"}
          </button>
        </>
      )}
      {linked && (
        <button type="button" disabled={pending} onClick={() => run(null)} className="text-ink-muted hover:text-ink underline-offset-2 hover:underline">
          Unlink reviews
        </button>
      )}
      {error && <span className="text-danger">{error}</span>}
    </div>
  );
}
