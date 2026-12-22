import CodeCard from "@/components/code-card";
import CodePlayground from "@/components/code-playground";
import { detectLang } from "@/lib/code-lang";

// Formatting for the lesson tips and "Need more context?" text (also used by the term pop-overs).

/**
 * A short formatted passage for the tips: a blank line starts a new paragraph, "- " lines make a
 * bullet list, "1. " lines a numbered list. Inside, `code` and **bold** work as usual.
 */
export function Rich({ text }: { text: string }) {
  // Blank lines split paragraphs; inside a block, runs of "- " / "1. " lines become lists and other runs become
  // paragraphs, so "Intro:" followed straight by bullet lines still renders as a lead-in plus a list.
  type Piece = { kind: "p" | "ul" | "ol"; lines: string[] };
  const pieces: Piece[] = [];
  for (const block of text.trim().split(/\n\s*\n/)) {
    let cur: Piece | null = null;
    for (const raw of block.split("\n")) {
      const l = raw.trim();
      if (!l) continue;
      const kind: Piece["kind"] = /^[-•]\s+/.test(l) ? "ul" : /^\d+[.)]\s+/.test(l) ? "ol" : "p";
      if (!cur || cur.kind !== kind) {
        cur = { kind, lines: [] };
        pieces.push(cur);
      }
      cur.lines.push(kind === "ul" ? l.replace(/^[-•]\s+/, "") : kind === "ol" ? l.replace(/^\d+[.)]\s+/, "") : l);
    }
  }
  return (
    <div className="space-y-2 text-[14px] leading-relaxed text-ink">
      {pieces.map((piece, i) =>
        piece.kind === "p" ? (
          <p key={i}>
            <Inline text={piece.lines.join(" ")} />
          </p>
        ) : piece.kind === "ul" ? (
          <ul key={i} className="list-disc pl-5 space-y-1 marker:text-ink-soft">
            {piece.lines.map((l, j) => (
              <li key={j}><Inline text={l} /></li>
            ))}
          </ul>
        ) : (
          <ol key={i} className="list-decimal pl-5 space-y-1 marker:text-ink-soft">
            {piece.lines.map((l, j) => (
              <li key={j}><Inline text={l} /></li>
            ))}
          </ol>
        )
      )}
    </div>
  );
}

/** Panel text: anything in backticks is shown as a code chip so it stands out from the words. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
          part.length > 26 ? (
            // Longer code gets its own little block so it can wrap instead of running out of the panel.
            <code key={i} className="block my-1.5 font-mono text-[0.88em] leading-relaxed text-primary bg-tint rounded-control px-2.5 py-1.5 whitespace-pre-wrap break-words">
              {part.slice(1, -1)}
            </code>
          ) : (
            <code key={i} className="font-mono text-[0.9em] text-ink rounded-xs px-1 py-px border border-line [overflow-wrap:anywhere] sm:whitespace-nowrap">
              {part.slice(1, -1)}
            </code>
          )
        ) : (
          <span key={i}>
            {/* **bold** for key words */}
            {part.split(/(\*\*[^*]+\*\*)/).map((s, j) =>
              s.startsWith("**") && s.endsWith("**") && s.length > 4 ? (
                <strong key={j} className="font-semibold text-ink">{s.slice(2, -2)}</strong>
              ) : (
                s
              )
            )}
          </span>
        )
      )}
    </>
  );
}

/** Runnable examples (JS, Python, SQL…) get the editor with a Run button, like the lesson code. */
export function ContextCode({ code }: { code: string }) {
  const lang = detectLang(code);
  return lang ? <CodePlayground code={code} lang={lang} /> : <CodeCard code={code} wrap={false} />;
}
