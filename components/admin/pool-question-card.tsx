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
      className={`min-w-0 rounded-card border border-line bg-subtle p-4 sm:p-5 transition-opacity ${greyed ? "opacity-40" : ""}`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="font-mono text-[11px] text-ink-muted [overflow-wrap:anywhere]">{q.id}</span>
        {q.section && <span className="text-[11px] text-ink-muted">{q.section}</span>}
        {q.status !== "active" && (
          <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-ink-muted capitalize">{q.status}</span>
        )}
        {(note || actions) && (
          <span className="ml-auto flex flex-wrap items-center justify-end gap-2">
            {note && <span className="text-[11px] font-semibold text-ink">{note}</span>}
            {actions}
          </span>
        )}
      </div>
      <p className="text-sm font-medium text-ink leading-relaxed break-words">{q.question}</p>
      {q.code && (
        <pre className="mt-3 bg-ground border border-line rounded-control p-3">
          <code className="block text-xs text-ink font-mono whitespace-pre-wrap break-words">{q.code}</code>
        </pre>
      )}
      <div className="mt-3 grid gap-1.5 grid-cols-1 sm:grid-cols-2">
        {q.options.map((opt, oi) => (
          <p
            key={oi}
            className={`text-xs px-3 py-2 rounded-control border whitespace-pre-line [overflow-wrap:anywhere] ${
              oi === q.correct ? "border-success/40 bg-success-tint text-success" : "border-line text-ink-muted"
            }`}
          >
            <span className="font-mono opacity-60 mr-1.5">{String.fromCharCode(65 + oi)}.</span>
            {opt}
          </p>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-muted leading-relaxed break-words">
        <span className="text-ink-muted font-semibold">Explanation: </span>
        {q.explanation}
      </p>
    </article>
  );
}
