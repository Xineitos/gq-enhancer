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
    <div className="mt-8 pt-6 border-t border-line" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold text-ink">Walk me through it</p>
          <p className="text-[12px] text-ink-muted mt-0.5">The code above, one step at a time: what runs, what changes, and what&apos;s printed.</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Hide walkthrough"
          className="w-8 h-8 shrink-0 rounded-full border border-line inline-flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
        >
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden>
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="mt-4 grid gap-4 2xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        {/* Code, with the current line highlighted */}
        <div className="code-theme rounded-card border border-line overflow-x-auto py-3">
          <pre className="m-0 font-mono text-[13px] leading-relaxed">
            {lines.map((html, i) => {
              const n = i + 1;
              const on = n === step.line;
              return (
                <div
                  key={i}
                  className={`flex pr-4 transition-colors duration-300 ${on ? "bg-primary/15" : ""}`}
                  style={on ? { boxShadow: "inset 3px 0 0 var(--color-primary, #2563eb)" } : undefined}
                >
                  <span className={`select-none w-10 shrink-0 pr-3 text-right ${on ? "text-primary font-semibold" : "code-gutter"}`}>{n}</span>
                  <span className="whitespace-pre" dangerouslySetInnerHTML={{ __html: html }} />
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
                  <div key={label} className={`flex items-baseline gap-3 px-4 py-2 transition-colors duration-500 ${changed ? "bg-warning-tint" : ""}`}>
                    <span className="w-32 shrink-0 text-[12px] font-semibold text-ink-soft">{label}</span>
                    <code className={`min-w-0 font-mono text-[13px] break-words ${value === "(empty)" ? "text-ink-soft" : "text-ink"}`}>{value}</code>
                  </div>
                );
              })}
            </div>
          )}

          <div className="rounded-card border border-line overflow-hidden">
            <p className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft border-b border-line bg-subtle">Output so far</p>
            <pre className="px-4 py-2 font-mono text-[13px] leading-relaxed min-h-[2.25rem] whitespace-pre-wrap">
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

      {/* Controls */}
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setAt(at - 1)}
          disabled={at === 0}
          className="h-10 px-4 rounded-full border border-line text-[13px] font-medium text-ink hover:bg-subtle disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          ← Previous
        </button>
        <div className="flex-1 flex gap-1.5" role="tablist" aria-label="Steps">
          {steps.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === at}
              aria-label={`Step ${i + 1}`}
              onClick={() => setAt(i)}
              className={`h-1.5 flex-1 rounded-full transition-colors ${i <= at ? "bg-primary" : "bg-ink/15 hover:bg-ink/30"}`}
            />
          ))}
        </div>
        {at < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => setAt(at + 1)}
            className="h-10 px-5 rounded-full bg-primary text-on-solid text-[13px] font-semibold hover:bg-primary-hover transition-colors"
          >
            Next →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setAt(0)}
            className="h-10 px-5 rounded-full border border-line text-[13px] font-semibold text-ink hover:bg-subtle transition-colors"
          >
            Start again
          </button>
        )}
      </div>
    </div>
  );
}
