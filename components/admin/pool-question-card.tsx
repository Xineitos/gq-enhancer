// Display of one pool question, shared by the Question Bank and a student's pool tab.
import type { ReactNode } from "react";

export interface PoolQuestionView {
  id: string;
  question: string;
  code: string | null;
  options: string[];
  correct: number;
  explanation: string;
  section: string | null;
  status: "draft" | "active" | "retired";
}

export default function PoolQuestionCard({
  q,
  greyed = false,
  note,
  actions,
}: {
  q: PoolQuestionView;
  /** Grey the card out (e.g. a question this student has already taken). */
  greyed?: boolean;
  /** Small label shown next to the ID (e.g. "Taken 7 Dec"). */
  note?: string;
  /** Buttons shown at the top right (editor views). */
  actions?: ReactNode;
}) {
  return (
    <article
      className={`rounded-xl border border-white/10 bg-gray-800/25 p-5 transition-opacity ${greyed ? "opacity-40" : ""}`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="font-mono text-[11px] text-gray-500">{q.id}</span>
        {q.section && <span className="text-[11px] text-gray-500">{q.section}</span>}
        {q.status !== "active" && (
          <span className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-gray-400 capitalize">{q.status}</span>
        )}
        {(note || actions) && (
          <span className="ml-auto flex items-center gap-2">
            {note && <span className="text-[11px] font-semibold text-gray-300">{note}</span>}
            {actions}
          </span>
        )}
      </div>
      <p className="text-sm font-medium text-white leading-relaxed">{q.question}</p>
      {q.code && (
        <pre className="mt-3 bg-gray-950/80 border border-white/10 rounded-lg p-3">
          <code className="block text-xs text-gray-200 font-mono whitespace-pre-wrap break-words">{q.code}</code>
        </pre>
      )}
      <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
        {q.options.map((opt, oi) => (
          <p
            key={oi}
            className={`text-xs px-3 py-2 rounded-lg border ${
              oi === q.correct ? "border-green-500/40 bg-green-500/10 text-green-200" : "border-white/5 text-gray-400"
            }`}
          >
            <span className="font-mono opacity-60 mr-1.5">{String.fromCharCode(65 + oi)}.</span>
            {opt}
          </p>
        ))}
      </div>
      <p className="mt-3 text-xs text-gray-500 leading-relaxed">
        <span className="text-gray-400 font-semibold">Explanation: </span>
        {q.explanation}
      </p>
    </article>
  );
}
