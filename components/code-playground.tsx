"use client";

// Editable, runnable lesson snippet. Looks like CodeCard, adds a Run button and an output panel.
// Code runs in the browser only (see lib/code-runner.ts): JS in a worker, Python via Pyodide,
// HTML and React in a sandboxed iframe preview.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LANG_LABEL, type RunnableLang } from "@/lib/code-lang";
import { highlight } from "@/lib/highlight";
import { buildHtmlDoc, buildReactDoc, runJs, runPython, type FrameMessage, type OutLine, type RunHandle } from "@/lib/code-runner";

const LINE_STYLE: Record<OutLine["kind"], string> = {
  log: "text-ink",
  info: "text-ink-muted",
  warn: "text-warning",
  error: "text-danger",
  system: "text-ink-muted italic",
};

// Appends an output line, skipping an exact repeat of an error (React reports render errors twice)
// and capping the log so a runaway loop of console.log can't flood the page.
function add(prev: OutLine[], l: OutLine): OutLine[] {
  const last = prev[prev.length - 1];
  if (l.kind === "error" && last && last.kind === "error" && last.text === l.text) return prev;
  if (prev.length >= 500) return prev;
  return [...prev, l];
}

export default function CodePlayground({ code, lang }: { code: string; lang: RunnableLang }) {
  const [src, setSrc] = useState(code);
  const [lines, setLines] = useState<OutLine[]>([]);
  const [running, setRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [frame, setFrame] = useState<{ id: string; doc: string } | null>(null);
  const [frameHeight, setFrameHeight] = useState(120);
  const handle = useRef<RunHandle | null>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const preview = lang === "html" || lang === "jsx";
  const edited = src !== code;
  const lineCount = src.split("\n").length;

  // Coloured copy of the code drawn under a transparent textarea (the usual "overlay" editor).
  // A trailing newline needs a space after it, or the last empty line has no height.
  const coloured = useMemo(() => highlight(src, lang) + (src.endsWith("\n") ? " " : ""), [src, lang]);

  // Messages from the preview iframe.
  useEffect(() => {
    if (!frame) return;
    const onMessage = (e: MessageEvent<FrameMessage>) => {
      if (e.source !== iframe.current?.contentWindow || e.data?.__cp !== frame.id) return;
      if (e.data.kind === "size") {
        setFrameHeight(Math.min(480, Math.max(60, Number(e.data.text) || 0)));
        setRunning(false);
        return;
      }
      const { kind, text } = e.data;
      setLines((l) => add(l, { kind, text }));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [frame]);

  useEffect(() => () => handle.current?.stop(), []);

  // Keep an open preview in step with the site's light/dark switch.
  useEffect(() => {
    if (!frame) return;
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      iframe.current?.contentWindow?.postMessage({ __cpTheme: root.classList.contains("dark") ? "dark" : "light" }, "*");
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [frame]);

  const run = useCallback(() => {
    handle.current?.stop();
    handle.current = null;
    setLines([]);
    setHasRun(true);
    setRunning(true);
    const push = (l: OutLine) => setLines((prev) => add(prev, l));
    const done = () => setRunning(false);
    if (lang === "js") handle.current = runJs(src, push, done);
    else if (lang === "python") handle.current = runPython(src, push, done);
    else {
      const id = Math.random().toString(36).slice(2);
      const dark = document.documentElement.classList.contains("dark");
      setFrame({ id, doc: lang === "html" ? buildHtmlDoc(src, id, dark) : buildReactDoc(src, id, dark) });
    }
  }, [lang, src]);

  const stop = () => {
    handle.current?.stop();
    handle.current = null;
    setRunning(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      run();
      return;
    }
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const el = e.currentTarget;
      const { selectionStart: a, selectionEnd: b } = el;
      const next = src.slice(0, a) + "  " + src.slice(b);
      setSrc(next);
      requestAnimationFrame(() => el.setSelectionRange(a + 2, a + 2));
    }
  };

  const busy = running && !preview;

  return (
    <div className="bg-panel border border-line rounded-card shadow-float overflow-hidden">
      <div className="flex items-center gap-1.5 pl-4 pr-2 h-10 bg-subtle border-b border-line">
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="ml-2 text-xs text-ink-muted">{LANG_LABEL[lang]}{edited ? " · edited" : ""}</span>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-ink-muted">Ctrl + Enter</span>
          {edited && (
            <button
              type="button"
              onClick={() => setSrc(code)}
              className="h-7 px-3 rounded-tag border border-line bg-panel text-xs font-medium text-ink hover:bg-tint transition-colors"
            >
              Reset
            </button>
          )}
          {busy ? (
            <button
              type="button"
              onClick={stop}
              className="h-7 px-3 rounded-tag border border-line bg-panel text-xs font-medium text-ink hover:bg-tint transition-colors"
            >
              Stop
            </button>
          ) : (
            <button
              type="button"
              onClick={run}
              className="h-7 px-3 rounded-tag bg-primary hover:bg-primary-hover text-on-solid text-xs font-medium transition-colors"
            >
              Run ▶
            </button>
          )}
        </div>
      </div>

      <div className="code-theme flex">
        <div aria-hidden className="code-gutter select-none py-3.5 pl-3 pr-2 text-right font-mono text-sm leading-relaxed">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        {/* Scrolls sideways as one: the highlighted <pre> sets the size, the textarea covers it exactly. */}
        <div className="flex-1 min-w-0 overflow-x-auto">
          <div className="relative min-w-full w-max">
            <pre
              aria-hidden
              className="m-0 px-3 py-3.5 font-mono text-sm leading-relaxed whitespace-pre pointer-events-none"
              dangerouslySetInnerHTML={{ __html: coloured }}
            />
            <textarea
              value={src}
              onChange={(e) => setSrc(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              wrap="off"
              aria-label={`${LANG_LABEL[lang]} code editor`}
              className="absolute inset-0 w-full h-full resize-none overflow-hidden bg-transparent px-3 py-3.5 font-mono text-sm leading-relaxed whitespace-pre text-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {hasRun && (
        <div className="border-t border-line">
          {preview && frame && (
            <div className="border-b border-line">
              <p className="px-4 pt-2.5 pb-1.5 text-xs text-ink-muted">Preview</p>
              <iframe
                key={frame.id}
                ref={iframe}
                title="Code preview"
                sandbox="allow-scripts"
                srcDoc={frame.doc}
                style={{ height: frameHeight }}
                className="block w-full bg-white dark:bg-[#1e1e1e]"
              />
            </div>
          )}
          <div className="bg-subtle px-4 py-3">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-xs text-ink-muted">Output</p>
              <button type="button" onClick={() => setLines([])} className="text-xs text-ink-muted hover:text-ink">
                Clear
              </button>
            </div>
            <div className="font-mono text-[13px] leading-relaxed max-h-72 overflow-y-auto">
              {lines.length === 0 ? (
                <p className="text-ink-muted italic">{running ? "Running…" : preview ? "No console output." : "No output. Use console.log() / print() to see values."}</p>
              ) : (
                lines.map((l, i) => (
                  <div key={i} className={`whitespace-pre-wrap break-words ${LINE_STYLE[l.kind]}`}>
                    {l.text}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
