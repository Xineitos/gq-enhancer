// Runs lesson code in the student's browser, away from the page itself:
//   - JavaScript runs in a Web Worker (no access to the page, and it can be killed if it loops forever).
//   - Python runs in a Web Worker with Pyodide, downloaded from the jsDelivr CDN the first time.
//   - HTML and React run in a sandboxed iframe (scripts only: no same-origin access, forms or popups).
// Every runner reports console output and errors as OutLine values. Browser-only module.

import { DEMO_STYLE } from "@/lib/css-demo";

export type OutKind = "log" | "info" | "warn" | "error" | "system";
export interface OutLine {
  kind: OutKind;
  text: string;
  /** Result grid (SQL): shown under the text. */
  table?: { columns: string[]; rows: string[][]; total: number };
}

const PYODIDE_VERSION = "0.29.5";
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const REACT_URL = "https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js";
const REACT_DOM_URL = "https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js";
const BABEL_URL = "https://cdn.jsdelivr.net/npm/@babel/standalone@7.29.19/babel.min.js";

/** Longest a script may run before it is treated as stuck (an infinite loop). */
const JS_SYNC_LIMIT_MS = 5000;
/** How long timers and promises may keep printing after the main script finishes. */
const JS_TOTAL_LIMIT_MS = 10000;
const PY_LIMIT_MS = 20000;

// Pretty-printer shared by the worker and the iframe (kept as source text so both can embed it).
export const FORMAT_SRC = String.raw`
function __fmt(v, depth, seen) {
  depth = depth || 0; seen = seen || new WeakSet();
  if (v === null) return "null";
  if (v === undefined) return "undefined";
  const t = typeof v;
  if (t === "string") return depth ? JSON.stringify(v) : v;
  if (t === "number" || t === "boolean") return String(v);
  if (t === "bigint") return v + "n";
  if (t === "symbol") return v.toString();
  if (t === "function") return v.prototype && /^class\s/.test(Function.prototype.toString.call(v)) ? "[class " + (v.name || "anonymous") + "]" : "[Function: " + (v.name || "anonymous") + "]";
  if (v instanceof Error) return v.name + ": " + v.message;
  if (seen.has(v)) return "[Circular]";
  if (depth > 4) return Array.isArray(v) ? "[Array]" : "[Object]";
  seen.add(v);
  try {
    if (Array.isArray(v)) return v.length === 0 ? "[]" : "[ " + v.map(function (x) { return __fmt(x, depth + 1, seen); }).join(", ") + " ]";
    if (v instanceof Map) return "Map(" + v.size + ") { " + Array.from(v).map(function (e) { return __fmt(e[0], depth + 1, seen) + " => " + __fmt(e[1], depth + 1, seen); }).join(", ") + " }";
    if (v instanceof Set) return "Set(" + v.size + ") { " + Array.from(v).map(function (x) { return __fmt(x, depth + 1, seen); }).join(", ") + " }";
    if (v instanceof Date) return isNaN(v) ? "Invalid Date" : v.toISOString();
    if (v instanceof RegExp) return String(v);
    if (typeof Promise !== "undefined" && v instanceof Promise) return "Promise { <pending> }";
    if (typeof WeakMap !== "undefined" && v instanceof WeakMap) return "WeakMap { <items unknown> }";
    if (typeof WeakSet !== "undefined" && v instanceof WeakSet) return "WeakSet { <items unknown> }";
    if (typeof Node !== "undefined" && v instanceof Node) return "<" + (v.nodeName || "node").toLowerCase() + ">";
    const name = v.constructor && v.constructor.name && v.constructor.name !== "Object" ? v.constructor.name + " " : "";
    const keys = Object.keys(v);
    if (!keys.length) return name + "{}";
    return name + "{ " + keys.map(function (k) { return (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)) + ": " + __fmt(v[k], depth + 1, seen); }).join(", ") + " }";
  } finally { seen.delete(v); }
}
function __join(args) {
  args = Array.prototype.slice.call(args);
  if (typeof args[0] === "string" && /%[sdifoOc]/.test(args[0])) {
    const first = args.shift();
    let out = first.replace(/%([sdifoOc])/g, function (m, f) {
      if (!args.length) return m;
      const a = args.shift();
      if (f === "c") return "";
      if (f === "d" || f === "i") return String(parseInt(a, 10));
      if (f === "f") return String(parseFloat(a));
      return typeof a === "string" ? a : __fmt(a, 1);
    });
    return [out].concat(args.map(function (a) { return __fmt(a); })).join(" ");
  }
  return args.map(function (a) { return __fmt(a); }).join(" ");
}`;

/* ------------------------------------------------------------------ JavaScript (worker) ------ */

/** Turns module syntax into plain script without changing line numbers. */
function stripModuleSyntax(code: string): string {
  return code
    .split("\n")
    .map((line) => {
      if (/^\s*import\s[^;]*from\s*["'][^"']+["'];?\s*$/.test(line) || /^\s*import\s*["'][^"']+["'];?\s*$/.test(line)) {
        return "// " + line.trim();
      }
      if (/^\s*export\s*\{[^}]*\}(\s*from\s*["'][^"']+["'])?;?\s*$/.test(line)) return "// " + line.trim();
      return line.replace(/^(\s*)export\s+default\s+(?=(async\s+)?(function|class)\b)/, "$1").replace(/^(\s*)export\s+default\s+/, "$1const __default = ").replace(/^(\s*)export\s+(?=(const|let|var|function|class|async)\b)/, "$1");
    })
    .join("\n");
}

const JS_PRELUDE = `${FORMAT_SRC}
const __send = (kind, text) => postMessage({ kind, text });
console.log = function () { __send("log", __join(arguments)); };
console.info = function () { __send("info", __join(arguments)); };
console.debug = console.log;
console.warn = function () { __send("warn", __join(arguments)); };
console.error = function () { __send("error", __join(arguments)); };
console.table = function (d) { __send("log", __fmt(d)); };
console.dir = function (d) { __send("log", __fmt(d)); };
console.assert = function (ok) { if (!ok) __send("error", "Assertion failed" + (arguments.length > 1 ? ": " + __join(Array.prototype.slice.call(arguments, 1)) : "")); };
const __counts = {}; console.count = function (l) { l = l === undefined ? "default" : l; __counts[l] = (__counts[l] || 0) + 1; __send("log", l + ": " + __counts[l]); };
const __timers = {}; console.time = function (l) { __timers[l || "default"] = performance.now(); };
console.timeEnd = function (l) { l = l || "default"; if (__timers[l] !== undefined) __send("log", l + ": " + (performance.now() - __timers[l]).toFixed(2) + " ms"); };
console.group = console.groupCollapsed = function () { if (arguments.length) __send("log", __join(arguments)); }; console.groupEnd = function () {};
function __err(e) {
  if (e instanceof Error) {
    const m = String(e.stack || "").match(/blob:[^\\s)]*?:(\\d+):(\\d+)/);
    const line = m ? Number(m[1]) - __OFFSET : 0;
    return "Uncaught " + e.name + ": " + e.message + (line > 0 ? "  (line " + line + ")" : "");
  }
  return "Uncaught " + __fmt(e, 1);
}
self.addEventListener("unhandledrejection", (e) => { e.preventDefault(); __send("error", __err(e.reason).replace("Uncaught", "Uncaught (in promise)")); });
self.addEventListener("error", (e) => { e.preventDefault(); __send("error", e.error ? __err(e.error) : String(e.message)); });`;

export interface RunHandle {
  stop: () => void;
}

export function runJs(code: string, onLine: (l: OutLine) => void, onDone: () => void): RunHandle {
  const preludeLines = JS_PRELUDE.split("\n").length + 1; // + "const __OFFSET" line
  const offset = preludeLines + 1; // + "async function __main() {" line
  const source =
    `${JS_PRELUDE}\nconst __OFFSET = ${offset};\nasync function __main() {\n${stripModuleSyntax(code)}\n}\n` +
    `__main().then(() => postMessage({ kind: "done" }), (e) => { __send("error", __err(e)); postMessage({ kind: "done" }); });`;
  const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
  const worker = new Worker(url);
  let finished = false;
  let stopped = false;

  const end = () => {
    if (stopped) return;
    stopped = true;
    clearTimeout(syncTimer);
    clearTimeout(totalTimer);
    worker.terminate();
    URL.revokeObjectURL(url);
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    onDone();
  };

  worker.onmessage = (e: MessageEvent<{ kind: OutKind | "done"; text?: string }>) => {
    if (e.data.kind === "done") {
      clearTimeout(syncTimer);
      finish();
      return;
    }
    onLine({ kind: e.data.kind, text: e.data.text ?? "" });
  };
  // A syntax error stops the worker from loading at all.
  worker.onerror = (e) => {
    e.preventDefault();
    const line = e.lineno ? e.lineno - offset : 0;
    const msg = String(e.message || "Error").replace(/^Uncaught\s+/, "");
    onLine({ kind: "error", text: `Uncaught ${msg}${line > 0 ? `  (line ${line})` : ""}` });
    end();
    finish();
  };

  const syncTimer = setTimeout(() => {
    if (finished) return;
    onLine({ kind: "system", text: `Stopped: the code was still running after ${JS_SYNC_LIMIT_MS / 1000} seconds (an infinite loop?).` });
    end();
    finish();
  }, JS_SYNC_LIMIT_MS);
  // Leave time for setTimeout / promise output, then clean up.
  const totalTimer = setTimeout(() => {
    end();
    finish();
  }, JS_TOTAL_LIMIT_MS);

  return {
    stop: () => {
      if (!finished) onLine({ kind: "system", text: "Stopped." });
      end();
      finish();
    },
  };
}

/* ------------------------------------------------------------------ Python (Pyodide worker) -- */

const PY_WORKER_SRC = `
importScripts("${PYODIDE_BASE}pyodide.js");
const ready = loadPyodide({ indexURL: "${PYODIDE_BASE}" }).then((py) => { postMessage({ kind: "ready" }); return py; },
  (e) => { postMessage({ kind: "loadfail", text: String(e && e.message || e) }); throw e; });
function tidy(tb) {
  // Keep the traceback header, frames from the student's code and the final error lines.
  const lines = tb.split("\\n");
  const out = [];
  let mine = false;
  for (const l of lines) {
    if (/^Traceback/.test(l)) { out.push(l); continue; }
    const frame = l.match(/^\\s+File "([^"]+)", (line \\d+.*)$/);
    if (frame) { mine = frame[1] === "<exec>"; if (mine) out.push("  " + frame[2]); continue; }
    if (/^\\s/.test(l)) { if (mine && !/^\\s*[~^]+\\s*$/.test(l) && !/\\.\\.\\.<\\d+ lines>\\.\\.\\./.test(l)) out.push(l); continue; }
    mine = false;
    out.push(l);
  }
  return out.join("\\n").trim();
}
self.onmessage = async (e) => {
  const { id, code } = e.data;
  let py;
  try { py = await ready; } catch { postMessage({ id, kind: "done" }); return; }
  py.setStdout({ batched: (s) => postMessage({ id, kind: "log", text: s }) });
  py.setStderr({ batched: (s) => postMessage({ id, kind: "warn", text: s }) });
  const globals = py.globals.get("dict")();
  try {
    await py.loadPackagesFromImports(code, { messageCallback: () => {} });
    const result = await py.runPythonAsync(code, { globals });
    if (result !== undefined && result !== null && typeof result !== "function") {
      const shown = result && typeof result.toString === "function" ? result.toString() : String(result);
      if (result && typeof result.destroy === "function") result.destroy();
      postMessage({ id, kind: "info", text: shown });
    }
  } catch (err) {
    postMessage({ id, kind: "error", text: tidy(String(err && err.message || err)) });
  } finally {
    globals.destroy();
  }
  postMessage({ id, kind: "done" });
};`;

let pyWorker: Worker | null = null;
let pyReady = false;
let pyRunId = 0;

function getPyWorker(): Worker {
  if (!pyWorker) {
    const url = URL.createObjectURL(new Blob([PY_WORKER_SRC], { type: "text/javascript" }));
    pyWorker = new Worker(url);
    pyReady = false;
    pyWorker.addEventListener("message", (e: MessageEvent<{ kind: string }>) => {
      if (e.data.kind === "ready") pyReady = true;
    });
  }
  return pyWorker;
}

function killPyWorker() {
  pyWorker?.terminate();
  pyWorker = null;
  pyReady = false;
}

export function runPython(code: string, onLine: (l: OutLine) => void, onDone: () => void): RunHandle {
  const worker = getPyWorker();
  const id = ++pyRunId;
  let finished = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const cleanup = () => {
    worker.removeEventListener("message", onMessage);
    worker.removeEventListener("error", onError);
    clearTimeout(timer);
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    cleanup();
    onDone();
  };
  const startTimer = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (finished) return;
      onLine({ kind: "system", text: `Stopped: the code was still running after ${PY_LIMIT_MS / 1000} seconds (an infinite loop?).` });
      killPyWorker();
      finish();
    }, PY_LIMIT_MS);
  };

  function onMessage(e: MessageEvent<{ id?: number; kind: string; text?: string }>) {
    const d = e.data;
    if (d.kind === "ready") {
      onLine({ kind: "system", text: "Python is ready." });
      startTimer();
      return;
    }
    if (d.kind === "loadfail") {
      onLine({ kind: "error", text: `Couldn't load Python: ${d.text}` });
      killPyWorker();
      finish();
      return;
    }
    if (d.id !== id) return;
    if (d.kind === "done") return finish();
    onLine({ kind: d.kind as OutKind, text: d.text ?? "" });
  }
  function onError() {
    onLine({ kind: "error", text: "Couldn't load Python (check your connection)." });
    killPyWorker();
    finish();
  }

  worker.addEventListener("message", onMessage);
  worker.addEventListener("error", onError);
  if (pyReady) startTimer();
  else onLine({ kind: "system", text: "Loading Python (first run downloads about 10 MB)…" });
  worker.postMessage({ id, code });

  return {
    stop: () => {
      if (finished) return;
      onLine({ kind: "system", text: "Stopped." });
      killPyWorker();
      finish();
    },
  };
}

/* ------------------------------------------------------------------ HTML / React (iframe) ---- */

export interface FrameMessage {
  __cp: string;
  kind: OutKind | "size";
  text: string;
}

function framePrelude(runId: string, dark: boolean): string {
  return `<script>
(function () {
${FORMAT_SRC}
  var RID = ${JSON.stringify(runId)};
  // Grey box with the image's alt text, used when an example image file doesn't exist.
  function __placeholder(label, w, h) {
    var dark = document.documentElement.classList.contains("cp-dark");
    label = String(label).slice(0, 40);
    w = Number(w) || Math.max(96, label.length * 7 + 40); h = Number(h) || 40;
    var esc = label.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><rect width="100%" height="100%" rx="6" fill="' + (dark ? "#2a2a2a" : "#ececec") + '"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" fill="' + (dark ? "#a3a3a3" : "#737373") + '">' + esc + '</text></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  // Follow the site's light/dark theme (the parent posts changes while the preview is open).
  document.documentElement.classList.toggle("cp-dark", ${dark ? "true" : "false"});
  window.addEventListener("message", function (e) {
    if (e.source === parent && e.data && typeof e.data.__cpTheme === "string") document.documentElement.classList.toggle("cp-dark", e.data.__cpTheme === "dark");
  });
  function send(kind, text) { try { parent.postMessage({ __cp: RID, kind: kind, text: text }, "*"); } catch (e) {} }
  window.__cpSend = send; window.__cpFmt = __fmt;
  console.log = function () { send("log", __join(arguments)); };
  console.info = function () { send("info", __join(arguments)); };
  console.debug = console.log;
  console.warn = function () { send("warn", __join(arguments)); };
  console.error = function () {
    var text = __join(arguments);
    if (/^The above error occurred|^Consider adding an error boundary/.test(text)) return; // React's duplicate notes
    send("error", text);
  };
  console.table = function (d) { send("log", __fmt(d)); };
  console.dir = function (d) { send("log", __fmt(d)); };
  window.alert = function (m) { send("info", "alert: " + (m === undefined ? "" : String(m))); };
  window.addEventListener("error", function (e) {
    if (e.target && e.target !== window && e.target.tagName) {
      var el = e.target, t = el.tagName.toLowerCase();
      var raw = el.getAttribute("src") || el.getAttribute("href") || "";
      var example = !/^(https?:)?\\/\\//i.test(raw); // a relative path like "logo.svg": an example file, not a real one
      if (t === "img") {
        if (el.dataset.cpPlaceholder) return;
        el.dataset.cpPlaceholder = "1";
        el.removeAttribute("srcset");
        el.src = __placeholder(el.getAttribute("alt") || raw.split("/").pop() || "image", el.getAttribute("width"), el.getAttribute("height"));
        if (!example) send("warn", "Couldn't load image " + raw + " (showing a placeholder).");
        return;
      }
      if (t === "source") return;
      if (!example) send("warn", "Couldn't load <" + t + "> " + raw);
      else if (t === "script") send("info", raw + " isn't part of this example, so it wasn't loaded.");
      return;
    }
    send("error", "Uncaught " + (e.error ? (e.error.name + ": " + e.error.message) : e.message));
  }, true);
  window.addEventListener("unhandledrejection", function (e) { send("error", "Uncaught (in promise) " + __fmt(e.reason, 1)); });
  document.addEventListener("submit", function (e) { e.preventDefault(); send("info", "Form submitted (blocked in the preview)."); }, true);
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (a) { e.preventDefault(); send("info", "Link clicked: " + a.getAttribute("href")); }
  }, true);
  function size() { send("size", String(Math.ceil(document.documentElement.getBoundingClientRect().height))); }
  window.addEventListener("load", function () {
    size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(document.documentElement);
  });
})();
<\/script>`;
}

const FRAME_STYLE = `<base href="https://example.invalid/"><style>html{color-scheme:light}html.cp-dark{color-scheme:dark}body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px;line-height:1.5;margin:12px;color:#0a0a0a;background:#fff}html.cp-dark body{color:#d4d4d4;background:#1e1e1e}</style>`;

export function buildHtmlDoc(code: string, runId: string, dark = false): string {
  const head = `<meta charset="utf-8">${FRAME_STYLE}${framePrelude(runId, dark)}`;
  if (/<head[^>]*>/i.test(code)) return code.replace(/<head[^>]*>/i, (m) => m + head);
  if (/<html[^>]*>/i.test(code)) return code.replace(/<html[^>]*>/i, (m) => `${m}<head>${head}</head>`);
  return `<!DOCTYPE html><html><head>${head}</head><body>${code}</body></html>`;
}

/** CSS lesson: the student's CSS applied to the (generated or edited) sample HTML. */
export function buildCssDoc(css: string, html: string, runId: string, dark = false): string {
  const safeCss = css.replace(/<\/style/gi, "<\\/style");
  return buildHtmlDoc(`${DEMO_STYLE}<style>${safeCss}</style>\n${html}`, runId, dark);
}

const HOOK_NAMES = [
  "useState", "useEffect", "useLayoutEffect", "useInsertionEffect", "useRef", "useMemo", "useCallback", "useContext",
  "createContext", "useReducer", "useId", "useTransition", "useDeferredValue", "useSyncExternalStore",
  "useImperativeHandle", "useDebugValue", "Fragment", "Component", "PureComponent", "memo", "forwardRef", "lazy",
  "Suspense", "StrictMode", "createElement", "cloneElement", "isValidElement", "Children", "startTransition",
];

/** Capitalised names the snippet defines (components to render). */
function componentNames(code: string): string[] {
  const names = new Set<string>();
  const re = /(?:^|[\s;])(?:function\s+([A-Z]\w*)|(?:const|let|var)\s+([A-Z]\w*)\s*=|class\s+([A-Z]\w*)\s+extends\s+(?:React\.)?(?:Component|PureComponent))/g;
  for (const m of code.matchAll(re)) names.add(m[1] || m[2] || m[3]);
  return [...names];
}

export function buildReactDoc(code: string, runId: string, dark = false): string {
  const names = componentNames(code);
  const cfg = JSON.stringify({ code: stripModuleSyntax(code), names, hooks: HOOK_NAMES });
  const main = `
(function () {
  var send = window.__cpSend, cfg = ${cfg.replace(/</g, "\\u003c")};
  if (!window.React || !window.ReactDOM || !window.Babel) { send("error", "Couldn't load React from the CDN (check your connection)."); return; }
  var compiled;
  try {
    compiled = Babel.transform(cfg.code, { presets: [["react", { runtime: "classic" }]], filename: "snippet.jsx", sourceType: "script", parserOpts: { allowReturnOutsideFunction: true } }).code;
  } catch (e) {
    send("error", String(e.message || e).replace(/^snippet\\.jsx: /, "SyntaxError: "));
    return;
  }
  var ret = "return {" + cfg.names.map(function (n) { return JSON.stringify(n) + ": typeof " + n + " !== 'undefined' ? " + n + " : undefined"; }).join(", ") + "};";
  var defs;
  try {
    defs = new Function("React", "ReactDOM", "const {" + cfg.hooks.join(", ") + "} = React;\\nreturn (function () {\\n" + compiled + "\\n" + ret + "\\n})();")(React, ReactDOM);
  } catch (e) {
    send("error", "Uncaught " + (e && e.name ? e.name + ": " + e.message : String(e)));
    return;
  }
  var pick = null;
  if (defs.App) pick = "App";
  else for (var i = cfg.names.length - 1; i >= 0; i--) {
    var d = defs[cfg.names[i]];
    if (typeof d === "function" || (d && typeof d === "object" && d.$$typeof)) { pick = cfg.names[i]; break; }
  }
  if (!pick) return;
  var C = defs[pick];
  class Boundary extends React.Component {
    constructor(p) { super(p); this.state = { error: null }; }
    static getDerivedStateFromError(error) { return { error: error }; }
    render() {
      if (this.state.error) return React.createElement("p", { style: { color: "#b42318", font: "13px ui-monospace, monospace" } }, "Render error: " + this.state.error.message);
      return this.props.children;
    }
  }
  send("info", "Rendered <" + pick + " /> below.");
  ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(Boundary, null, React.createElement(C)));
})();`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${FRAME_STYLE}${framePrelude(runId, dark)}
<script src="${REACT_URL}" crossorigin><\/script><script src="${REACT_DOM_URL}" crossorigin><\/script><script src="${BABEL_URL}" crossorigin><\/script>
</head><body><div id="root"></div><script>${main.replace(/<\/script/gi, "<\\/script")}<\/script></body></html>`;
}

export const HAS_PREVIEW = { html: true, jsx: true, js: false, python: false } as const;
