"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { ConceptExtra } from "@/lib/lessons/extras";
import { detectDisplayLang } from "@/lib/code-lang";
import { highlightAs } from "@/lib/highlight";
import { Inline } from "@/components/rich-text";
import { partsToGo } from "@/lib/parts-to-go";

type Part = NonNullable<ConceptExtra["parts"]>[number];
/** A part with its text already rendered on the server (formatting + linked context terms). */
export type RenderedPart = Omit<Part, "text" | "why"> & { text: ReactNode; why?: ReactNode };

/**
 * Where each concept's parts are: concept → part index (parts.length = the recap), and whether the
 * recap was reached (the quick check opens then). Lives in the lesson (LessonSteps) so the side panel
 * and the ← → keys follow the card.
 */
export const PartsContext = createContext<{
  at: (concept: number) => number;
  set: (concept: number, n: number) => void;
  done: (concept: number) => boolean;
} | null>(null);

const TICK = (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/**
 * A dense concept as bite-size parts, in a "step rail": the parts listed down the left (finished ones
 * ticked, with their one-line note underneath, so the rail builds up into the concept's notes and
 * empties again on the way back), one idea at a time on the right with the code lines it's about lit
 * up and what's in play (queues, output…). After the last part the recap lists every note and shows
 * the full, runnable code.
 */
export default function ConceptParts({
  concept,
  parts,
  code,
  codeCard,
}: {
  concept: number;
  parts: RenderedPart[];
  code?: string;
  codeCard?: ReactNode;
}) {
  const ctx = useContext(PartsContext);
  const [local, setLocal] = useState(0);
  const at = ctx ? ctx.at(concept) : local;
  const go = (n: number) => {
    if (n < 0 || n > parts.length) return;
    if (ctx) ctx.set(concept, n);
    else setLocal(n);
  };
  const recap = at >= parts.length;
  const part = parts[Math.min(at, parts.length - 1)];
  const prev = at > 0 ? parts[at - 1] : undefined;
  const checkOpen = ctx ? ctx.done(concept) : recap;

  const lines = useMemo(() => {
    if (!code) return [];
    const lang = detectDisplayLang(code);
    return code.split("\n").map((l) => highlightAs(l, lang) || " ");
  }, [code]);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[280px_minmax(0,1fr)] 2xl:grid-cols-[320px_minmax(0,1fr)] lg:gap-0">
      {/* The rail: every part, ticked once read, with its note underneath */}
      <nav aria-label="Parts of this concept" className="lg:pr-6 lg:border-r lg:border-line">
        <p className="px-2.5 mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">In this concept</p>
        <ol className="space-y-0.5">
          {parts.map((p, n) => {
            const read = n < at;
            const on = n === at;
            return (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => go(n)}
                  aria-current={on ? "step" : undefined}
                  className={`w-full flex items-start gap-3 rounded-control px-2.5 py-2 text-left transition-colors ${
                    on ? "bg-subtle ring-1 ring-line" : "hover:bg-subtle"
                  }`}
                >
                  <span
                    className={`mt-px w-5 h-5 shrink-0 rounded-full text-[10.5px] font-semibold tabular-nums inline-flex items-center justify-center ${
                      on ? "bg-primary text-on-solid" : read ? "bg-ink/10 text-ink" : "border border-line text-ink-soft"
                    }`}
                  >
                    {read ? TICK : n + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-[13.5px] leading-snug ${on ? "font-semibold text-ink" : read ? "text-ink-muted" : "text-ink-soft"}`}>{p.tab}</span>
                    {read && (
                      <span className="block mt-1 text-[12.5px] leading-relaxed text-ink lesson-rise">
                        <Inline text={p.note} />
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <p
          aria-live="polite"
          className={`mt-4 mx-2.5 pt-4 border-t border-line flex items-center gap-2 text-[12.5px] ${checkOpen ? "text-ink" : "text-ink-soft"}`}
        >
          {checkOpen ? (
            TICK
          ) : (
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          )}
          {checkOpen ? "Quick check is open" : `Quick check opens when you finish · ${partsToGo(Math.max(parts.length - at, 0))}`}
        </p>
      </nav>

      {/* The reading side */}
      <div data-part-top className="min-w-0 lg:pl-8 flex flex-col">
        {recap ? (
          <div key="recap" className="space-y-5 lesson-rise">
            <h3 className="text-[19px] sm:text-[22px] font-semibold leading-snug tracking-tight text-ink">Put it together</h3>
            <ol className="space-y-2.5 list-decimal pl-5 marker:text-ink-soft marker:text-[13px]">
              {parts.map((p, n) => (
                <li key={n} className="pl-1 text-[16px] leading-relaxed text-ink">
                  <Inline text={p.note} />
                </li>
              ))}
            </ol>
            {codeCard && (
              <div className="min-w-0 pt-2">
                <p className="mb-2 text-[13px] text-ink-muted">The whole thing: run it, or walk through it line by line.</p>
                {codeCard}
              </div>
            )}
          </div>
        ) : (
          <div key={at} className="space-y-4 lesson-rise">
            <h3 className="text-[19px] sm:text-[22px] font-semibold leading-snug tracking-tight text-ink break-words">{part.title}</h3>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.8] text-ink max-w-[68ch] break-words">{part.text}</p>
            {part.why && <p className="text-[14.5px] leading-relaxed text-ink-muted max-w-[68ch]">{part.why}</p>}

            {code && (
              <div className="code-theme rounded-card border border-line py-3 bg-panel min-w-0">
                <pre className="m-0 font-mono text-[13px] leading-relaxed">
                  {lines.map((html, i) => {
                    const n = i + 1;
                    const lit = part.lines?.includes(n);
                    const tag = part.tags?.find(([l]) => l === n)?.[1];
                    const focus = Boolean(part.lines?.length || part.tags?.length);
                    return (
                      <div
                        key={i}
                        className={`flex items-start pr-3 transition-all duration-300 ${lit ? "code-lit bg-primary/10" : tag ? "bg-ink/[0.04]" : ""} ${focus && !lit && !tag ? "opacity-70" : ""}`}
                        style={lit ? { boxShadow: "inset 3px 0 0 var(--color-primary, #0a0a0a)" } : undefined}
                      >
                        <span className={`select-none w-8 sm:w-10 shrink-0 pr-2 sm:pr-3 text-right ${lit ? "text-primary font-semibold" : "code-gutter"}`}>{n}</span>
                        <span className="min-w-0 flex-1 whitespace-pre-wrap break-words [overflow-wrap:anywhere]" dangerouslySetInnerHTML={{ __html: html }} />
                        {tag && <span className="ml-2 sm:ml-3 shrink-0 rounded-full border border-line bg-panel px-2 py-px font-sans text-[10.5px] font-semibold text-ink-muted">{tag}</span>}
                      </div>
                    );
                  })}
                </pre>
              </div>
            )}

            {part.state?.length ? (
              <div className={`grid gap-2 ${part.state.length >= 3 ? "sm:grid-cols-3" : part.state.length === 2 ? "sm:grid-cols-2" : ""}`}>
                {part.state.map((s) => {
                  const before = prev?.state?.find((x) => x.label === s.label)?.items ?? [];
                  return (
                    <div key={s.label} className="min-w-0 rounded-control border border-line px-3.5 py-2.5 min-h-[72px]">
                      <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-soft">{s.label}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {s.items.length ? (
                          s.items.map((item, n) => {
                            const fresh = !before.includes(item);
                            return (
                              <span
                                key={`${item}-${n}`}
                                className={`max-w-full [overflow-wrap:anywhere] font-mono text-[12.5px] px-2 py-0.5 rounded-xs border ${fresh ? "bg-primary text-on-solid border-transparent lesson-pop" : "bg-subtle text-ink border-line"}`}
                              >
                                {item}
                              </span>
                            );
                          })
                        ) : (
                          <span className="text-[12.5px] text-ink-soft">empty</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        )}

        {/* Inside a lesson, the lesson's own Previous / Next steps through the parts; these are only for a
            stand-alone ConceptParts. */}
        {!ctx && (
        <div className="mt-auto pt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => go(at - 1)}
            disabled={at === 0}
            className="h-10 px-4 rounded-full border border-line bg-panel text-[13px] font-medium text-ink hover:bg-subtle disabled:opacity-0 disabled:pointer-events-none transition-all"
          >
            ← Back
          </button>
          <span className="text-[12px] text-ink-soft tabular-nums">{recap ? "Recap" : `${at + 1} of ${parts.length}`}</span>
          {!recap ? (
            <button
              type="button"
              onClick={() => go(at + 1)}
              className="h-10 px-5 rounded-full bg-primary text-on-solid text-[13px] font-semibold hover:bg-primary-hover transition-colors"
            >
              {at === parts.length - 1 ? "Finish →" : "Next →"}
            </button>
          ) : (
            <span className="w-[72px]" aria-hidden />
          )}
        </div>
        )}
      </div>
    </div>
  );
}
