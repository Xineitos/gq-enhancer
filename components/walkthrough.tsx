"use client";

import { useEffect, useMemo, useState } from "react";
import type { ConceptExtra } from "@/lib/lessons/extras";
import { detectDisplayLang } from "@/lib/code-lang";
import { highlightAs } from "@/lib/highlight";
import { Inline } from "@/components/rich-text";

type Steps = NonNullable<ConceptExtra["walkthrough"]>["steps"];

/**
 * "Walk me through it": the concept's code with one line highlighted per step, a plain-words
 * explanation of what happens there, the state at that moment (call stack, queues, variables…) and
 * the output so far. Previous / Next (or ← →) move through the steps.
 */
export default function Walkthrough({ code, steps, onClose }: { code: string; steps: Steps; onClose: () => void }) {
  const [at, setAt] = useState(0);
  const step = steps[at];
  const lines = useMemo(() => {
    const lang = detectDisplayLang(code);
    return code.split("\n").map((l) => highlightAs(l, lang) || " ");
  }, [code]);
  const prev = steps[at - 1];

  // ← / → step through while the pointer is over the walkthrough (the lesson uses them for concepts otherwise).
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!hover) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.stopImmediatePropagation(); e.preventDefault(); setAt((a) => Math.min(a + 1, steps.length - 1)); }
      if (e.key === "ArrowLeft") { e.stopImmediatePropagation(); e.preventDefault(); setAt((a) => Math.max(a - 1, 0)); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [hover, steps.length]);

  return (
    <div
      className="bg-panel border border-line rounded-card shadow-float overflow-hidden lesson-pop"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Same header bar as the code card it replaces */}
      <div className="flex items-center gap-1.5 pl-4 pr-2 h-10 bg-subtle border-b border-line">
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="ml-2 min-w-0 truncate text-xs font-semibold text-primary" title="Walk me through it">Walk me through it</span>
        <span className="hidden sm:inline text-xs text-ink-muted">· ← → to step</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-auto shrink-0 h-7 px-3 rounded-tag border border-line bg-panel text-xs font-medium text-ink hover:bg-tint transition-colors"
        >
          Back to code
        </button>
      </div>

      {/* Side by side only when the walkthrough itself is wide enough; otherwise the code sits on top.
          Long lines wrap (indented under their start) so there's never a sideways scroll. */}
      <div className="@container">
      <div className="p-4 grid gap-4 @4xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        {/* Code, with the current line highlighted */}
        <div className="code-theme rounded-card border border-line py-3">
          <pre className="m-0 font-mono text-[13px] leading-relaxed">
            {lines.map((html, i) => {
              const n = i + 1;
              const on = n === step.line;
              return (
                <div
                  key={i}
                  className={`flex pr-4 transition-colors duration-300 ${on ? "code-lit bg-code-active" : ""}`}
                  style={on ? { boxShadow: "inset 3px 0 0 var(--color-primary)" } : undefined}
                >
                  <span className={`select-none w-10 shrink-0 pr-3 text-right ${on ? "text-primary font-semibold" : "code-gutter"}`}>{n}</span>
                  <span className="min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere]" dangerouslySetInnerHTML={{ __html: html }} />
                </div>
              );
            })}
          </pre>
        </div>

        {/* What happens at this step */}
        <div className="space-y-3">
          <div key={at} className="rounded-card border border-primary/25 bg-tint px-4 py-3 lesson-rise">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-primary mb-1 tabular-nums">
              Step {at + 1} of {steps.length} · line {step.line}
            </p>
            <p className="text-[14px] leading-relaxed text-ink">
              <Inline text={step.text} />
            </p>
          </div>

          {step.state && step.state.length > 0 && (
            <div className="rounded-card border border-line divide-y divide-line overflow-hidden">
              {step.state.map(([label, value]) => {
                const before = prev?.state?.find(([l]) => l === label)?.[1];
                const changed = prev !== undefined && before !== value;
                return (
                  <div key={label} className={`flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 px-4 py-2 transition-colors duration-500 ${changed ? "bg-warning-tint" : ""}`}>
                    <span className="sm:w-32 shrink-0 text-[12px] font-semibold text-ink-soft">{label}</span>
                    <code className={`min-w-0 font-mono text-[13px] break-words [overflow-wrap:anywhere] ${value === "(empty)" ? "text-ink-soft" : "text-ink"}`}>{value}</code>
                  </div>
                );
              })}
            </div>
          )}

          <div className="rounded-card border border-line overflow-hidden">
            <p className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft border-b border-line bg-subtle">Output so far</p>
            <pre className="px-4 py-2 font-mono text-[13px] leading-relaxed min-h-[2.25rem] whitespace-pre-wrap [overflow-wrap:anywhere]">
              {step.output?.length ? (
                step.output.map((l, i) => (
                  <span key={i} className={`block ${prev && i >= (prev.output?.length ?? 0) ? "text-primary font-semibold" : "text-ink"}`}>
                    {l}
                  </span>
                ))
              ) : (
                <span className="text-ink-soft">(nothing yet)</span>
              )}
            </pre>
          </div>
        </div>
      </div>
      </div>

      {/* Controls */}
      <div className="px-4 pb-4 flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => setAt(at - 1)}
          disabled={at === 0}
          className="shrink-0 h-10 px-3 sm:px-4 rounded-full border border-line text-[13px] font-medium text-ink hover:bg-subtle disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          ← Previous
        </button>
        <div className="flex-1 min-w-0 flex gap-1" role="tablist" aria-label="Steps">
          {steps.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === at}
              aria-label={`Step ${i + 1}`}
              onClick={() => setAt(i)}
              className={`h-1.5 flex-1 min-w-0 rounded-full transition-colors ${i <= at ? "bg-primary" : "bg-ink/15 hover:bg-ink/30"}`}
            />
          ))}
        </div>
        {at < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => setAt(at + 1)}
            className="shrink-0 h-10 px-4 sm:px-5 rounded-full bg-primary text-on-solid text-[13px] font-semibold hover:bg-primary-hover transition-colors"
          >
            Next →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setAt(0)}
            className="shrink-0 h-10 px-4 sm:px-5 rounded-full border border-line text-[13px] font-semibold text-ink hover:bg-subtle transition-colors"
          >
            Start again
          </button>
        )}
      </div>
    </div>
  );
}
