"use client";

// Editable, runnable lesson snippet. Looks like CodeCard, adds a Run button and an output panel.
// Code runs in the browser only: JS in a worker and Python via Pyodide (lib/code-runner.ts),
// SQL on a sample DuckDB database (lib/sql-runner.ts), and HTML, React and CSS in a sandboxed
// iframe preview. CSS snippets get a second, editable HTML tab with generated sample markup.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { LANG_LABEL, type RunnableLang } from "@/lib/code-lang";
import { highlight } from "@/lib/highlight";
import { buildCssDoc, buildHtmlDoc, buildReactDoc, runJs, runPython, type FrameMessage, type OutLine, type RunHandle } from "@/lib/code-runner";
import { cssDemoHtml } from "@/lib/css-demo";
import { runSql } from "@/lib/sql-runner";
import { SAMPLE_TABLES } from "@/lib/sql-sample";

const LINE_STYLE: Record<OutLine["kind"], string> = {
  log: "text-ink",
  info: "text-ink-muted",
  warn: "text-warning",
  error: "text-danger",
  system: "text-ink-muted italic",
};

const WIDTHS = [
  { label: "Full", value: 0 },
  { label: "Tablet", value: 768 },
  { label: "Phone", value: 375 },
];

const SMALL_BTN = "h-7 px-3 rounded-tag border border-line bg-panel text-xs font-medium text-ink hover:bg-tint transition-colors";

// Appends an output line, skipping an exact repeat of an error (React reports render errors twice)
// and capping the log so a runaway loop of console.log can't flood the page.
function add(prev: OutLine[], l: OutLine): OutLine[] {
  const last = prev[prev.length - 1];
  if (l.kind === "error" && last && last.kind === "error" && last.text === l.text) return prev;
  if (prev.length >= 500) return prev;
  return [...prev, l];
}

export function Editor({ value, onChange, lang, onRun, label }: { value: string; onChange: (v: string) => void; lang: RunnableLang; onRun: () => void; label: string }) {
  const lineCount = value.split("\n").length;
  // Coloured copy of the code drawn under a transparent textarea (the usual "overlay" editor).
  // A trailing newline needs a space after it, or the last empty line has no height.
  const coloured = useMemo(() => highlight(value, lang) + (value.endsWith("\n") ? " " : ""), [value, lang]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      onRun();
      return;
    }
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const el = e.currentTarget;
      const { selectionStart: a, selectionEnd: b } = el;
      onChange(value.slice(0, a) + "  " + value.slice(b));
      requestAnimationFrame(() => el.setSelectionRange(a + 2, a + 2));
    }
  };

  return (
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
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            wrap="off"
            aria-label={label}
            className="absolute inset-0 w-full h-full resize-none overflow-hidden bg-transparent px-3 py-3.5 font-mono text-sm leading-relaxed whitespace-pre text-transparent outline-none"
          />
        </div>
      </div>
    </div>
  );
}

function ResultTable({ table }: { table: NonNullable<OutLine["table"]> }) {
  return (
    <div className="my-1.5 overflow-x-auto rounded-xs border border-line bg-panel">
      <table className="min-w-full text-xs">
        <thead>
          <tr className="bg-tint">
            {table.columns.map((c, i) => (
              <th key={i} className="px-2.5 py-1.5 text-left font-semibold text-ink whitespace-nowrap border-b border-line">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, ri) => (
            <tr key={ri} className="border-b border-line last:border-b-0">
              {r.map((v, ci) => (
                <td key={ci} className={`px-2.5 py-1 whitespace-nowrap ${v === "NULL" ? "text-ink-muted italic" : "text-ink"}`}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.total > table.rows.length && (
        <p className="px-2.5 py-1 text-[11px] text-ink-muted border-t border-line">
          Showing the first {table.rows.length} of {table.total} rows.
        </p>
      )}
    </div>
  );
}

export default function CodePlayground({ code, lang, headerAction }: { code: string; lang: RunnableLang; /** Extra button in the header (e.g. "Walk me through it"). */ headerAction?: ReactNode }) {
  const demoHtml = useMemo(() => (lang === "css" ? cssDemoHtml(code) : ""), [code, lang]);
  const [src, setSrc] = useState(code);
  const [html, setHtml] = useState(demoHtml);
  const [tab, setTab] = useState<"main" | "html">("main");
  const [lines, setLines] = useState<OutLine[]>([]);
  const [running, setRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [frame, setFrame] = useState<{ id: string; doc: string } | null>(null);
  const [frameHeight, setFrameHeight] = useState(120);
  const [width, setWidth] = useState(0);
  const [showTables, setShowTables] = useState(false);
  const handle = useRef<RunHandle | null>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const preview = lang === "html" || lang === "jsx" || lang === "css";
  const edited = src !== code || html !== demoHtml;

  // Messages from the preview iframe.
  useEffect(() => {
    if (!frame) return;
    const onMessage = (e: MessageEvent<FrameMessage>) => {
      if (e.source !== iframe.current?.contentWindow || e.data?.__cp !== frame.id) return;
      if (e.data.kind === "size") {
        setFrameHeight(Math.min(520, Math.max(60, Number(e.data.text) || 0)));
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
    else if (lang === "sql") handle.current = runSql(src, push, done);
    else {
      const id = Math.random().toString(36).slice(2);
      const dark = document.documentElement.classList.contains("dark");
      const doc = lang === "html" ? buildHtmlDoc(src, id, dark) : lang === "css" ? buildCssDoc(src, html, id, dark) : buildReactDoc(src, id, dark);
      setFrame({ id, doc });
    }
  }, [lang, src, html]);

  const stop = () => {
    handle.current?.stop();
    handle.current = null;
    setRunning(false);
  };

  const reset = () => {
    setSrc(code);
    setHtml(demoHtml);
  };

  const busy = running && !preview;
  const tabBtn = (t: "main" | "html", text: string) => (
    <button
      type="button"
      onClick={() => setTab(t)}
      className={`h-7 px-3 text-xs font-medium rounded-tag transition-colors ${tab === t ? "bg-panel text-ink shadow-segment" : "text-ink-muted hover:text-ink"}`}
    >
      {text}
    </button>
  );

  return (
    <div className="bg-panel border border-line rounded-card shadow-float overflow-hidden">
      {/* The buttons wrap onto a second line on narrow phones instead of pushing out of the card. */}
      <div className="flex flex-wrap items-center gap-1.5 pl-4 pr-2 min-h-10 py-1.5 bg-subtle border-b border-line">
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        {lang === "css" ? (
          <div className="ml-2 flex items-center gap-0.5 rounded-tag bg-tint p-0.5">
            {tabBtn("main", "CSS")}
            {tabBtn("html", "HTML")}
          </div>
        ) : (
          <span className="ml-2 text-xs text-ink-muted">{LANG_LABEL[lang]}</span>
        )}
        {edited && <span className="text-xs text-ink-muted">· edited</span>}
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {headerAction}
          <span className="hidden sm:inline text-xs text-ink-muted">Ctrl + Enter</span>
          {lang === "sql" && (
            <button type="button" onClick={() => setShowTables((v) => !v)} className={SMALL_BTN}>
              {showTables ? "Hide tables" : "Sample data"}
            </button>
          )}
          {edited && (
            <button type="button" onClick={reset} className={SMALL_BTN}>
              Reset
            </button>
          )}
          {busy ? (
            <button type="button" onClick={stop} className={SMALL_BTN}>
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

      {lang === "sql" && showTables && (
        <div className="px-4 py-3 border-b border-line bg-subtle text-xs">
          <p className="text-ink-muted mb-2">
            Queries run on a small sample database that is reset on every run. Dates are relative to today.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
            {SAMPLE_TABLES.map((t) => (
              <li key={t.name} className="min-w-0">
                <span className="font-mono font-semibold text-ink">{t.name}</span>
                <span className="text-ink-muted"> ({t.columns})</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "html" && lang === "css" ? (
        <Editor value={html} onChange={setHtml} lang="html" onRun={run} label="Sample HTML editor" />
      ) : (
        <Editor value={src} onChange={setSrc} lang={lang} onRun={run} label={`${LANG_LABEL[lang]} code editor`} />
      )}
      {lang === "css" && tab === "main" && (
        <p className="px-4 py-2 text-xs text-ink-muted border-t border-line">The preview uses sample HTML built from these selectors. See or change it in the HTML tab.</p>
      )}

      {hasRun && (
        <div className="border-t border-line">
          {preview && frame && (
            <div className="border-b border-line">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-2 pb-1.5">
                <p className="text-xs text-ink-muted">Preview</p>
                <div className="flex items-center gap-0.5 rounded-tag bg-tint p-0.5">
                  {WIDTHS.map((w) => (
                    <button
                      key={w.label}
                      type="button"
                      onClick={() => setWidth(w.value)}
                      className={`h-6 px-2.5 text-[11px] font-medium rounded-tag transition-colors ${width === w.value ? "bg-panel text-ink shadow-segment" : "text-ink-muted hover:text-ink"}`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto">
                <iframe
                  key={frame.id}
                  ref={iframe}
                  title="Code preview"
                  sandbox="allow-scripts"
                  srcDoc={frame.doc}
                  style={{ height: frameHeight, width: width || "100%" }}
                  className={`block bg-white dark:bg-[#1e1e1e] ${width ? "mx-auto border-x border-line" : ""}`}
                />
              </div>
            </div>
          )}
          <div className="bg-subtle px-4 py-3">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-xs text-ink-muted">Output</p>
              <button type="button" onClick={() => setLines([])} className="text-xs text-ink-muted hover:text-ink">
                Clear
              </button>
            </div>
            <div className={`font-mono text-[13px] leading-relaxed overflow-y-auto ${lang === "sql" ? "max-h-[32rem]" : "max-h-72"}`}>
              {lines.length === 0 ? (
                <p className="text-ink-muted italic">
                  {running ? "Running…" : preview ? "No console output." : lang === "sql" ? "No results." : "No output. Use console.log() / print() to see values."}
                </p>
              ) : (
                lines.map((l, i) => (
                  <div key={i} className={`whitespace-pre-wrap break-words ${LINE_STYLE[l.kind]}`}>
                    {l.text}
                    {l.table && <ResultTable table={l.table} />}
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
