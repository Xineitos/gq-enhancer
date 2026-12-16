"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { ConceptExtra } from "@/lib/lessons/extras";
import { detectDisplayLang } from "@/lib/code-lang";
import { highlightAs } from "@/lib/highlight";
import { Inline } from "@/components/rich-text";

type Part = NonNullable<ConceptExtra["parts"]>[number];
/** A part with its text already rendered on the server (formatting + linked context terms). */
export type RenderedPart = Omit<Part, "text" | "why"> & { text: ReactNode; why?: ReactNode };

/**
 * Where each concept's parts are: concept → part index (parts.length = the recap). Lives in the
 * lesson (LessonSteps) so "Your notes" in the side panel and the ← → keys follow the card.
 */
export const PartsContext = createContext<{ at: (concept: number) => number; set: (concept: number, n: number) => void } | null>(null);

/**
 * A dense concept as bite-size parts: tabs for each part plus a recap, one idea at a time with the
 * code lines it's about lit up and what's in play (queues, output…). The recap lists every note and
 * shows the full, runnable code.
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

  const lines = useMemo(() => {
    if (!code) return [];
    const lang = detectDisplayLang(code);
    return code.split("\n").map((l) => highlightAs(l, lang) || " ");
  }, [code]);

  return (
    <div className="space-y-5">
      {/* One tab per part, then the recap */}
      {/* A quiet row: a thin line over each part's name, filled up to the current part. */}
      <div className="flex gap-1.5" role="tablist" aria-label="Parts of this concept">
        {[...parts.map((p) => p.tab), "Recap"].map((tab, n) => {
          const on = n === at;
          return (
            <button
              key={n}
              type="button"
              role="tab"
              aria-selected={on}
              aria-label={`${n < parts.length ? `Part ${n + 1}` : "Recap"}: ${tab}`}
              title={tab}
              onClick={() => go(n)}
              className="group min-w-0 flex-1 text-left pt-1 pb-1 outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded-xs"
            >
              <span
                className={`block h-[3px] rounded-full transition-colors duration-300 ${on ? "bg-primary" : n < at ? "bg-primary/35" : "bg-ink/10 group-hover:bg-ink/25"}`}
                aria-hidden
              />
              <span
                className={`hidden sm:block mt-2 truncate text-[12px] leading-tight transition-colors ${
                  on ? "text-ink font-semibold" : "text-ink-soft group-hover:text-ink-muted"
                }`}
              >
                {tab}
              </span>
            </button>
          );
        })}
      </div>

      {recap ? (
        <div key="recap" className="space-y-5 lesson-rise">
          <div className="rounded-[22px] border border-line bg-subtle p-5 sm:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Put it together</p>
            <ol className="mt-3 grid gap-2.5 md:grid-cols-2">
              {parts.map((p, n) => (
                <li key={n} className="flex gap-3 rounded-control border border-line bg-panel px-4 py-3 text-[15px] leading-relaxed text-ink">
                  <span className="shrink-0 w-6 h-6 mt-0.5 rounded-full bg-primary text-on-solid text-[12px] font-semibold inline-flex items-center justify-center tabular-nums">{n + 1}</span>
                  <span className="min-w-0"><Inline text={p.note} /></span>
                </li>
              ))}
            </ol>
          </div>
          {codeCard && (
            <div className="min-w-0">
              <p className="mb-2 text-[13px] text-ink-muted">The whole thing: run it, or walk through it line by line.</p>
              {codeCard}
            </div>
          )}
        </div>
      ) : (
        <div
          key={at}
          className={`rounded-[22px] border border-line bg-subtle p-5 sm:p-6 grid gap-6 items-start lesson-rise ${
            code || part.state?.length ? "2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" : ""
          }`}
        >
          <div className="space-y-3 max-w-[68ch]">
            <span className="w-10 h-10 rounded-control bg-primary text-on-solid text-[16px] font-bold inline-flex items-center justify-center tabular-nums">{at + 1}</span>
            <h3 className="text-[19px] font-semibold leading-snug tracking-tight text-ink">{part.title}</h3>
            <p className="text-[16px] leading-[1.75] text-ink">{part.text}</p>
            {part.why && <p className="text-[14.5px] leading-relaxed text-ink-muted">{part.why}</p>}
          </div>

          {Boolean(code || part.state?.length) && <div className="min-w-0 space-y-3">
            {code && (
              <div className="code-theme rounded-card border border-line overflow-x-auto py-3 bg-panel">
                <pre className="m-0 font-mono text-[13px] leading-relaxed">
                  {lines.map((html, i) => {
                    const n = i + 1;
                    const lit = part.lines?.includes(n);
                    const tag = part.tags?.find(([l]) => l === n)?.[1];
                    const focus = Boolean(part.lines?.length || part.tags?.length);
                    return (
                      <div
                        key={i}
                        className={`flex items-center pr-3 transition-all duration-300 ${lit ? "bg-primary/10" : tag ? "bg-ink/[0.04]" : ""} ${focus && !lit && !tag ? "opacity-40" : ""}`}
                        style={lit ? { boxShadow: "inset 3px 0 0 var(--color-primary, #0a0a0a)" } : undefined}
                      >
                        <span className={`select-none w-10 shrink-0 pr-3 text-right ${lit ? "text-primary font-semibold" : "code-gutter"}`}>{n}</span>
                        <span className="whitespace-pre flex-1" dangerouslySetInnerHTML={{ __html: html }} />
                        {tag && <span className="ml-3 shrink-0 rounded-full border border-line bg-panel px-2 py-px font-sans text-[10.5px] font-semibold text-ink-muted">{tag}</span>}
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
                    <div key={s.label} className="rounded-control border border-line bg-panel px-3.5 py-2.5 min-h-[72px]">
                      <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-soft">{s.label}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {s.items.length ? (
                          s.items.map((item, n) => {
                            const fresh = !before.includes(item);
                            return (
                              <span
                                key={`${item}-${n}`}
                                className={`font-mono text-[12.5px] px-2 py-0.5 rounded-xs border ${fresh ? "bg-primary text-on-solid border-transparent lesson-pop" : "bg-subtle text-ink border-line"}`}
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
          </div>}
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(at - 1)}
          disabled={at === 0}
          className="h-10 px-4 rounded-full border border-line bg-panel text-[13px] font-medium text-ink hover:bg-subtle disabled:opacity-0 disabled:pointer-events-none transition-all"
        >
          ← Back
        </button>
        <span className="hidden sm:inline text-[12px] text-ink-soft">← → move through the parts</span>
        {!recap && (
          <button
            type="button"
            onClick={() => go(at + 1)}
            className="h-10 px-5 rounded-full bg-primary text-on-solid text-[13px] font-semibold hover:bg-primary-hover transition-colors"
          >
            {at === parts.length - 1 ? "Put it together →" : "Next part →"}
          </button>
        )}
      </div>
    </div>
  );
}

/** Side panel for a concept with parts: notes appear as each part is reached and leave on the way back. */
export function PartNotes({ notes, at }: { notes: string[]; at: number }) {
  const shown = Math.min(at + 1, notes.length);
  return (
    <div className="rounded-[22px] border border-line bg-panel p-6">
      <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
        Your notes <span className="normal-case tracking-normal font-medium tabular-nums">{shown} of {notes.length}</span>
      </p>
      <ul className="mt-3 space-y-3">
        {notes.map((t, i) =>
          i < shown ? (
            <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-ink lesson-rise">
              <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
              <span className="min-w-0"><Inline text={t} /></span>
            </li>
          ) : (
            <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-ink-soft">
              <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-ink/15" aria-hidden />
              Part {i + 1}…
            </li>
          )
        )}
      </ul>
    </div>
  );
}
