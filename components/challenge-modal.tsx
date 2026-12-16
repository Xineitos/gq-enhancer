"use client";

import { useEffect, useRef, useState } from "react";
import type { ConceptExtra } from "@/lib/lessons/extras";
import { Editor } from "@/components/code-playground";
import { Inline } from "@/components/rich-text";
import { runJs, type OutLine, type RunHandle } from "@/lib/code-runner";

type Challenge = NonNullable<ConceptExtra["challenges"]>[number];

/** How long to keep listening after the script finishes, for timers / promises that print late. */
const SETTLE_MS = 400;

/**
 * "Challenge me": a few short buggy snippets about one concept. Fix the code, press Run & check, and
 * your console output is compared with the expected output (exactly, and with no errors). Hints, a
 * reset and the solution are there when stuck; the explanation shows once it's solved or revealed.
 */
export default function ChallengeModal({
  heading,
  challenges,
  solved,
  onSolved,
  onClose,
}: {
  heading: string;
  challenges: Challenge[];
  /** Indexes already solved (kept by the lesson for this visit). */
  solved: number[];
  onSolved: (i: number) => void;
  onClose: () => void;
}) {
  const firstOpen = challenges.findIndex((_, i) => !solved.includes(i));
  const [at, setAt] = useState(firstOpen === -1 ? 0 : firstOpen);
  // Each challenge keeps its own edits while the pop-up is open.
  const [codes, setCodes] = useState<string[]>(() => challenges.map((c) => c.code));
  const [out, setOut] = useState<OutLine[] | null>(null);
  const [status, setStatus] = useState<"idle" | "running" | "pass" | "fail">("idle");
  const [hint, setHint] = useState(false);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const handle = useRef<RunHandle | null>(null);
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const ch = challenges[at];
  const code = codes[at];
  const isSolved = solved.includes(at);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      handle.current?.stop();
      clearTimeout(settle.current);
    };
  }, [onClose]);

  const stopRun = () => {
    handle.current?.stop();
    handle.current = null;
    clearTimeout(settle.current);
  };

  const go = (i: number) => {
    stopRun();
    setAt(i);
    setOut(null);
    setStatus("idle");
    setHint(false);
  };

  const run = () => {
    stopRun();
    const lines: OutLine[] = [];
    setOut([]);
    setStatus("running");
    const check = () => {
      const logs = lines.filter((l) => l.kind === "log" || l.kind === "info" || l.kind === "warn").map((l) => l.text.trim());
      const errors = lines.some((l) => l.kind === "error" || l.text.startsWith("Stopped"));
      const pass = !errors && logs.length === ch.expected.length && logs.every((l, i) => l === ch.expected[i].trim());
      setStatus(pass ? "pass" : "fail");
      if (pass) onSolved(at);
      handle.current?.stop();
      handle.current = null;
    };
    handle.current = runJs(
      code,
      (l) => {
        if (l.kind === "system" && l.text === "Stopped.") return;
        lines.push(l);
        setOut([...lines]);
      },
      () => {
        clearTimeout(settle.current);
        settle.current = setTimeout(check, SETTLE_MS);
      }
    );
  };

  const setCode = (v: string) => {
    setCodes((cs) => cs.map((c, i) => (i === at ? v : c)));
    if (status !== "running") setStatus("idle");
  };

  const reveal = () => {
    setRevealed((r) => new Set(r).add(at));
    setCode(ch.solution);
    setOut(null);
    setStatus("idle");
  };

  const showExplain = status === "pass" || revealed.has(at);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Challenge: ${heading}`}
        className="tile-pop w-full max-w-3xl max-h-[92vh] flex flex-col rounded-[22px] border border-line bg-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: concept, challenge tabs, close */}
        <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-4 border-b border-line">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">Challenge</p>
            <p className="text-[15px] font-semibold text-ink truncate">{heading}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex gap-1.5" role="tablist" aria-label="Challenges">
              {challenges.map((c, i) => {
                const done = solved.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === at}
                    onClick={() => go(i)}
                    title={c.title + (done ? " (fixed)" : "")}
                    className={`w-8 h-8 rounded-full text-[12px] font-semibold inline-flex items-center justify-center transition-colors ${
                      done
                        ? "bg-success text-on-solid"
                        : i === at
                        ? "bg-primary text-on-solid"
                        : "bg-tint text-ink-muted hover:text-ink"
                    } ${i === at ? "ring-2 ring-offset-2 ring-offset-panel ring-primary/40" : ""}`}
                  >
                    {done ? "✓" : i + 1}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-8 h-8 rounded-full border border-line inline-flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
            >
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden>
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div key={at} className="overflow-y-auto px-6 py-5 space-y-4 lesson-rise">
          <div>
            <p className="text-[16px] font-semibold text-ink">{ch.title}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-ink">
              <Inline text={ch.task} />
            </p>
            <p className="mt-1 text-[12px] text-ink-muted">This code has a bug. Fix it so the output matches.</p>
          </div>

          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div className="rounded-control border border-line overflow-hidden">
              <Editor value={code} onChange={setCode} lang="js" onRun={run} label="Challenge code editor" />
            </div>
            <div className="rounded-control border border-line bg-subtle px-3.5 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-1.5">Expected output</p>
              <pre className="font-mono text-[13px] leading-relaxed text-ink whitespace-pre-wrap">{ch.expected.join("\n")}</pre>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={run}
              disabled={status === "running"}
              className="h-10 px-5 rounded-full bg-primary text-on-solid text-[13px] font-semibold hover:bg-primary-hover disabled:opacity-60 transition-colors"
            >
              {status === "running" ? "Checking…" : "Run & check ▶"}
            </button>
            <button
              type="button"
              onClick={() => setHint((h) => !h)}
              className="h-10 px-4 rounded-full border border-line text-[13px] font-medium text-ink hover:bg-subtle transition-colors"
            >
              {hint ? "Hide hint" : "Hint"}
            </button>
            <button
              type="button"
              onClick={() => {
                setCode(ch.code);
                setOut(null);
              }}
              className="h-10 px-4 rounded-full border border-line text-[13px] font-medium text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
            >
              Reset
            </button>
            {!revealed.has(at) && status !== "pass" && (
              <button
                type="button"
                onClick={reveal}
                className="h-10 px-4 rounded-full text-[13px] font-medium text-ink-muted hover:text-ink transition-colors"
              >
                Show solution
              </button>
            )}
            <span className="ml-auto text-[11px] text-ink-soft hidden sm:inline">Ctrl/⌘ + Enter runs it</span>
          </div>

          {hint && (
            <div className="rounded-control border border-warning/25 bg-warning-tint px-3.5 py-2.5 text-[13px] leading-relaxed text-ink lesson-rise">
              <span className="font-semibold text-warning">Hint: </span>
              <Inline text={ch.hint} />
            </div>
          )}

          {out && (
            <div className="rounded-control border border-line overflow-hidden">
              <p className="px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wide text-ink-soft border-b border-line bg-subtle">Your output</p>
              <pre className="px-3.5 py-2.5 font-mono text-[13px] leading-relaxed whitespace-pre-wrap min-h-[2.5rem]">
                {out.length === 0 ? (
                  <span className="text-ink-soft">{status === "running" ? "Running…" : "(nothing printed)"}</span>
                ) : (
                  out.map((l, i) => (
                    <span key={i} className={`block ${l.kind === "error" ? "text-danger" : l.kind === "system" ? "text-ink-muted italic" : "text-ink"}`}>
                      {l.text}
                    </span>
                  ))
                )}
              </pre>
            </div>
          )}

          {status === "fail" && (
            <p className="rounded-control border border-danger/25 bg-danger-tint px-3.5 py-2.5 text-[13px] text-ink lesson-rise">
              <span className="font-semibold text-danger">Not yet. </span>
              {out?.some((l) => l.kind === "error") ? "The code throws an error — read the red line above." : "Your output doesn't match the expected output yet."}
            </p>
          )}

          {showExplain && (
            <div
              className={`rounded-control border px-3.5 py-2.5 text-[13px] leading-relaxed text-ink lesson-rise ${
                status === "pass" ? "border-success/25 bg-success-tint" : "border-line bg-subtle"
              }`}
            >
              <p className={`font-semibold ${status === "pass" ? "text-success" : "text-ink"}`}>
                {status === "pass" ? (isSolved && revealed.has(at) ? "Works now." : "Fixed it!") : "Here's the fix."}
              </p>
              <p className="mt-1">
                <Inline text={ch.explain} />
              </p>
            </div>
          )}

          {status === "pass" && (
            <div className="flex justify-end">
              {solved.length >= challenges.length ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-5 rounded-full bg-success text-on-solid text-[13px] font-semibold hover:opacity-90 transition-opacity"
                >
                  All {challenges.length} fixed — back to the lesson
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => go(challenges.findIndex((_, i) => !solved.includes(i)))}
                  className="h-10 px-5 rounded-full bg-primary text-on-solid text-[13px] font-semibold hover:bg-primary-hover transition-colors"
                >
                  Next challenge →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
